import mongoose from "mongoose";
import User from "../Modals/Auth.js";

// SUBSCRIBE / UNSUBSCRIBE
export const toggleSubscription = async (req, res) => {
  try {
    const { subscriberId, channelUid } = req.body;

    if (!mongoose.Types.ObjectId.isValid(subscriberId) || !channelUid) {
      return res.status(400).json({
        message: "Valid subscriber ID and channel UID are required",
      });
    }

    const subscriber = await User.findById(subscriberId);
    const channel = await User.findOne({ uid: channelUid });

    if (!subscriber || !channel) {
      return res.status(404).json({
        message: "User or channel not found",
      });
    }

    if (subscriber._id.equals(channel._id)) {
      return res.status(400).json({
        message: "You cannot subscribe to your own channel",
      });
    }

    const alreadySubscribed = channel.subscribers.some(
      (id) => id.toString() === subscriber._id.toString(),
    );

    if (alreadySubscribed) {
      await User.findByIdAndUpdate(channel._id, {
        $pull: { subscribers: subscriber._id },
      });

      await User.findByIdAndUpdate(subscriber._id, {
        $pull: { subscriptions: channel._id },
      });

      return res.status(200).json({
        message: "Unsubscribed successfully",
        subscribed: false,
      });
    }

    await User.findByIdAndUpdate(channel._id, {
      $addToSet: { subscribers: subscriber._id },
    });

    await User.findByIdAndUpdate(subscriber._id, {
      $addToSet: { subscriptions: channel._id },
    });

    return res.status(200).json({
      message: "Subscribed successfully",
      subscribed: true,
    });
  } catch (error) {
    console.error("Subscription error:", error);

    return res.status(500).json({
      message: "Subscription operation failed",
    });
  }
};

// CHECK SUBSCRIPTION STATUS
export const getSubscriptionStatus = async (req, res) => {
  try {
    const { subscriberId, channelUid } = req.params;

    if (!mongoose.Types.ObjectId.isValid(subscriberId)) {
      return res.status(400).json({
        message: "Invalid subscriber ID",
      });
    }

    const subscriber = await User.findById(subscriberId);
    const channel = await User.findOne({ uid: channelUid });

    if (!subscriber || !channel) {
      return res.status(404).json({
        message: "User or channel not found",
      });
    }

    const subscribed = channel.subscribers.some(
      (id) => id.toString() === subscriber._id.toString(),
    );

    return res.status(200).json({
      subscribed,
      subscriberCount: channel.subscribers.length,
    });
  } catch (error) {
    console.error("Subscription status error:", error);

    return res.status(500).json({
      message: "Could not fetch subscription status",
    });
  }
};

// GET CHANNEL SUBSCRIBER COUNT
export const getSubscriberCount = async (req, res) => {
  try {
    const { channelUid } = req.params;

    const channel = await User.findOne({ uid: channelUid });

    if (!channel) {
      return res.status(404).json({
        message: "Channel not found",
      });
    }

    return res.status(200).json({
      subscriberCount: channel.subscribers.length,
    });
  } catch (error) {
    console.error("Subscriber count error:", error);

    return res.status(500).json({
      message: "Could not fetch subscriber count",
    });
  }
};
