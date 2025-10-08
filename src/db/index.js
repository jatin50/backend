import mongoose from "mongoose";
import { DB_name} from "../constants.js";
import express from "express";
 const mongoUrl = process.env.MONGO_URI;
 const app = express();

export const connectDB = async () => {
  try {
    await mongoose.connect(`${process.env.MONGO_URI}/${DB_name}`);
    app.on("error", (err) => {
      console.error("Server error:", err)
    //   throw err;
    })
    console.log("Connected to MongoDB");
app.listen(process.env.PORT, () => {
      console.log(`Server is running on port ${process.env.PORT}`);
  }) 
}catch(error) {
    console.error("Error connecting to MongoDB:", error);
    process.exit(1);
  }
};
export default connectDB
