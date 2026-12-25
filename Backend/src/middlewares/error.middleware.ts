import type { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/ApiError.js";

// Note here _ prefix only means there parameters are unused
// this middleware does only one thing checks the type of error and sends the response for that error to user 
const errorHandler = (err: unknown, _req: Request, res: Response, _next: NextFunction):void => {
    // Expected / user error  
    if(err instanceof ApiError){
         res.status(err.statusCode).json({
            success: false, 
            statusCode: err.statusCode, 
            message: err.message, 
            errors: err.errors
        })
    }else{// Unexpected / system error 
        console.error(err)
        res.status(500).json({
            success: false,
            message: "Internal Server Error", 
            errors: []
        })
    }
}

export {errorHandler}