import express , { Express, Request, Response, RequestHandler } from "express";
import cors from "cors";
import { errorHandler } from "./middlewares/error.middleware.js";
import urlRouter from "./routes/url.routes.js";


const app : Express = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "*",
    credentials: true,
  })
);

app.use(express.json({limit: "16kb"}))
app.use(express.urlencoded({extended: true, limit: "16kb"}))
app.use(express.static("public"))

// Basic endpoints 
app.get("/", (req:Request, res : Response) => {
  res.json({
    success: true, 
    message: "Passed"
  })
})


app.use("/", urlRouter)

// Global error handler (keep after all routes)
app.use(errorHandler); 

export default app;