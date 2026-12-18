import express from "express";

import {
  toggleSubscription,
  getSubscriptionStatus,
  getSubscriberCount,
} from "../controllers/subscription.js";

const router = express.Router();

router.post("/toggle", toggleSubscription);

router.get("/status/:subscriberId/:channelUid", getSubscriptionStatus);

router.get("/count/:channelUid", getSubscriberCount);

export default router;
