import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

import carRoutes from './routes/cars.js'
import requestRoutes from "./routes/requests.js"
import authRoutes from "./routes/auth.js"
import stripeRoutes from "./routes/stripe.js"

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

  app.use("/cars", carRoutes);
  app.use("/requests", requestRoutes)
  app.use("/auth", authRoutes)
  app.use("/api/stripe", stripeRoutes)
  const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log("🚀 Backend running on port 5000"))