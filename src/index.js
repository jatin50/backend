import connectDB from "./db/index.js";
import dotenv from "dotenv";
import { app } from "./app.js";
dotenv.config( 
    { path: "./.env" }
);

connectDB()
.then(() => {
    app.get('/', (req, res) => {
        res.send('API is running...');
    });
    console.log("Database connected successfully");
})
.catch((error) => {
    console.error("Database connection failed:", error);
    process.exit(1);
});