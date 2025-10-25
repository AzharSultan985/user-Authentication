import express from "express";
import dotenv from "dotenv";

import cors from "cors";
import authRoutes from './Routes/authRoutes.js'

import cookieParser from "cookie-parser";
import connectDB from './models/db.js'
const app = express();

dotenv.config();
app.use(cookieParser());

connectDB()


app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));
app.use(express.json());

// Routes
app.use("/api", authRoutes);





const PORT = process.env.PORT ;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
