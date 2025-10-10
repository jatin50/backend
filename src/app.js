import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
  const app = express();
app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: false,
}));
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true , limit: "50mb"}));
app.use(cookieParser());

import userRoutes from "./routes/user.route.js";
app.use("/api/users", userRoutes);
export { app };