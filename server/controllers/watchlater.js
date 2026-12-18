import WatchLater from "../Modals/watchlater.js";

// ADD TO WATCH LATER
export const addWatchLater = async (req, res) => {
  try {
    const { userId, videoId } = req.body;

    if (!userId || !videoId) {
      return res.status(400).json({
        message: "User ID and Video ID are required.",
      });
    }

    const existing = await WatchLater.findOne({
      userid: userId,
      videoid: videoId,
    });
    if (existing) {
      return res.status(200).json({
        message: "Video is already in Watch Later.",
        result: existing,
      });
    }

    const savedVideo = await WatchLater.create({
      userid: userId,
      videoid: videoId,
    });

    return res.status(201).json({
      message: "Video added to Watch Later.",
      result: savedVideo,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(200).json({
        message: "Video is already in Watch Later.",
      });
    }

    console.error("Add Watch Later Error:", error);

    return res.status(500).json({
      message: "Unable to add video to Watch Later.",
      error: error.message,
    });
  }
};

// REMOVE FROM WATCH LATER
export const removeWatchLater = async (req, res) => {
  try {
    const { userId, videoId } = req.body;

    if (!userId || !videoId) {
      return res.status(400).json({
        message: "User ID and Video ID are required.",
      });
    }

    const deleted = await WatchLater.findOneAndDelete({
      userid: userId,
      videoid: videoId,
    });

    return res.status(200).json({
      message: deleted
        ? "Video removed from Watch Later."
        : "Video was not saved.",
      result: deleted,
    });
  } catch (error) {
    console.error("Remove Watch Later Error:", error);

    return res.status(500).json({
      message: "Unable to remove video.",
      error: error.message,
    });
  }
};

// GET USER WATCH LATER VIDEOS
export const getWatchLater = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({
        message: "User ID is required.",
      });
    }

    const savedVideos = await WatchLater.find({
      userid: userId,
    })
      .populate("videoid")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Watch Later videos fetched successfully.",
      result: savedVideos,
    });
  } catch (error) {
    console.error("Get Watch Later Error:", error);

    return res.status(500).json({
      message: "Unable to fetch Watch Later videos.",
      error: error.message,
    });
  }
};
