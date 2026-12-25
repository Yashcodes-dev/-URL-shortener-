import mongoose from "mongoose";

const connectDB = async (): Promise<void> => {
  try {
    const mongoUri  = process.env.MONGODB_URI as string;
    if (!mongoUri) {
      throw new Error("MONGODB_URI environment variable is not set");
    }
 
    const connectionInstance = await mongoose.connect(mongoUri);
    console.log(
      `MongoDB connected successfully!`
    );
  } catch (error: any) {
    console.error("MongoDB connection failed:", error);
    process.exit(1);
  }
};

export default connectDB;