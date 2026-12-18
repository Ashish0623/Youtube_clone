import History from "../Modals/history.js";

// ADD / UPDATE WATCH HISTORY
export const addHistory = async (req, res) => {
  try {
    const { userId, videoId } = req.body;

    if (!userId || !videoId) {
      return res.status(400).json({
        message: "User ID and Video ID are required.",
      });
    }

    const historyItem = await History.findOneAndUpdate(
      {
        userid: userId,
        videoid: videoId,
      },
      {
        $set: {
          watchedAt: new Date(),
        },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      },
    );

    return res.status(200).json({
      message: "Watch history saved successfully.",
      result: historyItem,
    });
  } catch (error) {
    console.error("Add History Error:", error);

    return res.status(500).json({
      message: "Unable to save watch history.",
      error: error.message,
    });
  }
};

// GET USER WATCH HISTORY
export const getHistory = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({
        message: "User ID is required.",
      });
    }

    const history = await History.find({
      userid: userId,
    })
      .populate("videoid")
      .sort({ watchedAt: -1 });

    return res.status(200).json({
      message: "Watch history fetched successfully.",
      result: history,
    });
  } catch (error) {
    console.error("Get History Error:", error);

    return res.status(500).json({
      message: "Unable to fetch watch history.",
      error: error.message,
    });
  }
};

// REMOVE SINGLE HISTORY ITEM
export const removeHistory = async (req, res) => {
  try {
    const { historyId } = req.params;
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({
        message: "User ID is required.",
      });
    }

    const deleted = await History.findOneAndDelete({
      _id: historyId,
      userid: userId,
    });

    if (!deleted) {
      return res.status(404).json({
        message: "History item not found.",
      });
    }

    return res.status(200).json({
      message: "History item removed successfully.",
      result: deleted,
    });
  } catch (error) {
    console.error("Remove History Error:", error);

    return res.status(500).json({
      message: "Unable to remove history item.",
      error: error.message,
    });
  }
};

// CLEAR COMPLETE USER HISTORY
export const clearHistory = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({
        message: "User ID is required.",
      });
    }

    const deleted = await History.deleteMany({
      userid: userId,
    });

    return res.status(200).json({
      message: "Watch history cleared successfully.",
      deletedCount: deleted.deletedCount,
    });
  } catch (error) {
    console.error("Clear History Error:", error);

    return res.status(500).json({
      message: "Unable to clear watch history.",
      error: error.message,
    });
  }
};
