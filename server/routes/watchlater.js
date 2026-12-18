import express from "express";

import {
  addWatchLater,
  removeWatchLater,
  getWatchLater,
} from "../controllers/watchlater.js";

const router = express.Router();

// Add video
router.post("/add", addWatchLater);

// Remove video
router.delete("/remove", removeWatchLater);

// Get user's saved videos
router.get("/:userId", getWatchLater);

export default router;
