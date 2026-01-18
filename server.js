import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Config
const PORT = process.env.PORT || 5000;
const MONGO_URI =
  process.env.MONGO_URI || "mongodb://127.0.0.1:27017/ecommerceDB";

// MongoDB connection
import connectDB from "./config/db.js";

connectDB();
import User from "./models/User.js";
import Product from "./models/Product.js";

console.log("✅ Models loaded successfully");

app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));




import authRoutes from "./routes/authRoutes.js";

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);


import productRoutes from "./routes/productRoutes.js";

app.use("/api/products", productRoutes);




import orderRoutes from "./routes/orderRoutes.js";
app.use("/api/orders", orderRoutes);
