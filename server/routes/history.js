import express from "express";

import {
  addHistory,
  getHistory,
  removeHistory,
  clearHistory,
} from "../controllers/history.js";

const router = express.Router();

router.post("/add", addHistory);
router.get("/:userId", getHistory);
router.delete("/remove/:historyId", removeHistory);
router.delete("/clear/:userId", clearHistory);

export default router;
