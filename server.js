import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import bankRoutes from "./routes/bank.js";

dotenv.config();

const app = express();
app.use(express.json());

await mongoose.connect(process.env.MONGO_URI);
console.log("✅ Connected to MongoDB");

app.use("/", bankRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
