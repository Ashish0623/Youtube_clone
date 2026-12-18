import express from "express";

import {
  addComment,
  getComments,
  updateComment,
  deleteComment,
} from "../controllers/comment.js";

const router = express.Router();

router.post("/add", addComment);
router.get("/:videoId", getComments);
router.put("/update/:commentId", updateComment);
router.delete("/delete/:commentId", deleteComment);

export default router;
