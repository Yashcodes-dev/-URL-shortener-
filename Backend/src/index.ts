import dotenv ,  {config} from "dotenv";
import connectDB from "./config/index.js";
import app from "./app.js";

config();

const PORT = process.env.PORT || 8000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on PORT: ${PORT}`);
    });
  })
  .catch((error) => {
    console.error(error);
  });


