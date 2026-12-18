import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import path from "path";

import userroutes from "./routes/auth.js";
import videoroutes from "./routes/video.js";
import watchlaterRoutes from "./routes/watchlater.js";
import commentRoutes from "./routes/comment.js";

import historyRoutes from "./routes/history.js";
import subscriptionRoutes from "./routes/subscription.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());

app.use(express.json({ limit: "30mb" }));
app.use(express.urlencoded({ limit: "30mb", extended: true }));

// Static folder for uploaded videos
app.use("/uploads", express.static(path.resolve("uploads")));

// Routes
app.get("/", (req, res) => {
  res.send("YourTube Backend Server is Running!");
});

app.use("/api/users", userroutes);
app.use("/api/video", videoroutes);
app.use("/api/watchlater", watchlaterRoutes);
app.use("/api/comment", commentRoutes);
app.use("/api/history", historyRoutes);
app.use("/api/subscription", subscriptionRoutes);
// MongoDB Connection
const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully!");
  })
  .catch((error) => {
    console.log("MongoDB Connection Error:", error);
  });

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
