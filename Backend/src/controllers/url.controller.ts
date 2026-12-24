import asyncHandler from "../utils/asyncHandler.js";
import type { Request, Response, NextFunction } from "express";
import { generateShortCode, validateUrl } from "../utils/url.util.js";
import { Url } from "../models/url.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";



const createShortURL  = asyncHandler(async(req: Request, res: Response, next: NextFunction) => {
     
    const{originalUrl}= req.body?? {}
    
    if(!originalUrl){
        throw new ApiError(400, "URL not sent")
    }

    const url = validateUrl(originalUrl)
    const shortCode = generateShortCode(8)

    const createdUrl = await Url.create({
        originalUrl: url,
        shortCode
    })

    
    const host = req.get("host"); //gives the domain + port of the req
    // here ternary just handles the case where host can be undefined 
    const shortUrl = host
        ? `${req.protocol}://${host}/${createdUrl.shortCode}`
        : `/${createdUrl.shortCode}`;

    res.status(201).json(
        new ApiResponse(
            201,
            {
                id: createdUrl._id, //given by db
                originalUrl: createdUrl.originalUrl,
                shortCode: createdUrl.shortCode,
                shortUrl,
                clicks: createdUrl.clicks,
            },
            "Generated short URL successfully!"
        )
    );

});


const redirectUrl = asyncHandler(async(req: Request, res: Response, next: NextFunction) => {

    const{shortCode} = req.params

    if (typeof shortCode !== "string") {
      throw new ApiError(400, "ShortCode must be a string");
    }

    const trimmed = shortCode.trim()
    if(!trimmed){
      throw new ApiError(400, "ShortCode is required");
    }

  const urlDoc = await Url.findOneAndUpdate(
    { shortCode: trimmed },//look in the urls collection for a document where shortCode equals to this shortCode
    { $inc: { clicks: 1 } },//mongoDb operator , this means increment by , so this add 1
    { returnDocument: "after" } // by default mongoDB returns the document which we requested for initially , "after" tells it : give me the updated document
  )

  if(!urlDoc){
    throw new ApiError(404, "Short URL not found")
  }
  
  res.redirect(urlDoc.originalUrl)


})





export {
    createShortURL,
    redirectUrl
}
