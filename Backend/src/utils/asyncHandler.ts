import type { RequestHandler } from "express";

const asyncHandler = (fn: RequestHandler): RequestHandler => {
  return async(req, res, next) => {
    try{
      await fn(req, res, next)
    } catch(err) {
      next(err);
    }
  }
}

// () => { ( )=> {} } 
// removing curly braces for the outer function --> js shorthand
//() => () => {}


export default asyncHandler

























// // const asyncHandler = () => {}

// import { fail } from "node:assert"

// export {asyncHandler}

// const asyncHandler = (fn) => async (req, res, next) => {
//   try {
//     await fn(res, req, next)
//   } catch (err) {
//     res.status(err.code || 500).json({
//       success: false,
//       message: err.message
//     })
//   }
// }



// route.post("/home", getHome), getHome has access to req, res and next  
// getHome = asyncHandler((req, res, next))=> {
//   controller logic 
// })