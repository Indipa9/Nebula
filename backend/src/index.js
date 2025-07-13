import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";

import {connectDB}from "./lib/db.js";
import authRoutes from "./routes/auth.route.js";
dotenv.config();

const app=express();

const PORT=process.env.PORT 

 app.use(express.json());// Middleware to parse JSON requests  

app.use("/api/auth",authRoutes);

app.listen(PORT,()=>{
    console.log("Server is running on port:"+ PORT);
    connectDB();
});