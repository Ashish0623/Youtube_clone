import express from "express";

import {
  uploadvideo,
  getallvideo,
  getchannelvideos,
  likeVideo,
  dislikeVideo,
  getVideoReaction,
} from "../controllers/video.js";

import upload from "../filehelper/filehelper.js";

const router = express.Router();

// Upload video
router.post(
  "/upload",
  (req, res, next) => {
    upload.single("file")(req, res, (error) => {
      if (error) {
        const message =
          error.code === "LIMIT_FILE_SIZE"
            ? "Video size must be less than 100 MB."
            : error.message;

        return res.status(400).json({ message });
      }

      next();
    });
  },
  uploadvideo,
);

// Like video
router.post("/:videoId/like", likeVideo);

// Dislike video
router.post("/:videoId/dislike", dislikeVideo);

// Get user's reaction
router.get("/:videoId/reaction/:userId", getVideoReaction);

// Get videos of a particular channel
router.get("/channel/:channelId", getchannelvideos);

// Get all videos
router.get("/getall", getallvideo);

export default router;
