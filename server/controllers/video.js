import Video from "../Modals/video.js";

// UPLOAD VIDEO
export const uploadvideo = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Please upload an MP4 video.",
      });
    }

    const { videotitle, videochanel, uploader, isShort } = req.body;

    if (!videotitle || !videochanel || !uploader) {
      return res.status(400).json({
        message: "Video title, channel name and uploader are required.",
      });
    }

    const newVideo = await Video.create({
      videotitle,
      filename: req.file.originalname,
      filepath: `/uploads/${req.file.filename}`,
      filetype: req.file.mimetype,
      filesize: req.file.size,
      videochanel,
      uploader,
      isShort: isShort === "true",
    });

    return res.status(201).json({
      message: "Video uploaded successfully!",
      result: newVideo,
    });
  } catch (error) {
    console.error("Video Upload Error:", error);

    return res.status(500).json({
      message: "Something went wrong while uploading video.",
      error: error.message,
    });
  }
};

// GET ALL VIDEOS
export const getallvideo = async (req, res) => {
  try {
    const videos = await Video.find().sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Videos fetched successfully",
      result: videos,
    });
  } catch (error) {
    console.error("Get Videos Error:", error);

    return res.status(500).json({
      message: "Unable to fetch videos.",
      error: error.message,
    });
  }
};

// GET CHANNEL VIDEOS
export const getchannelvideos = async (req, res) => {
  try {
    const { channelId } = req.params;

    const videos = await Video.find({
      uploader: channelId,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Channel videos fetched successfully.",
      result: videos,
    });
  } catch (error) {
    console.error("Get Channel Videos Error:", error);

    return res.status(500).json({
      message: "Unable to fetch channel videos.",
      error: error.message,
    });
  }
};

// LIKE VIDEO
export const likeVideo = async (req, res) => {
  try {
    const { videoId } = req.params;
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({
        message: "User ID is required.",
      });
    }

    const video = await Video.findById(videoId);

    if (!video) {
      return res.status(404).json({
        message: "Video not found.",
      });
    }

    const alreadyLiked = video.likedBy.includes(userId);

    if (alreadyLiked) {
      video.likedBy.pull(userId);
    } else {
      video.likedBy.addToSet(userId);
      video.dislikedBy.pull(userId);
    }

    video.Like = video.likedBy.length;
    video.Dislike = video.dislikedBy.length;

    await video.save();

    return res.status(200).json({
      message: alreadyLiked ? "Like removed." : "Video liked.",
      result: {
        Like: video.Like,
        Dislike: video.Dislike,
        isLiked: !alreadyLiked,
        isDisliked: false,
      },
    });
  } catch (error) {
    console.error("Like Video Error:", error);

    return res.status(500).json({
      message: "Unable to like video.",
      error: error.message,
    });
  }
};

// DISLIKE VIDEO
export const dislikeVideo = async (req, res) => {
  try {
    const { videoId } = req.params;
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({
        message: "User ID is required.",
      });
    }

    const video = await Video.findById(videoId);

    if (!video) {
      return res.status(404).json({
        message: "Video not found.",
      });
    }

    const alreadyDisliked = video.dislikedBy.includes(userId);

    if (alreadyDisliked) {
      video.dislikedBy.pull(userId);
    } else {
      video.dislikedBy.addToSet(userId);
      video.likedBy.pull(userId);
    }

    video.Like = video.likedBy.length;
    video.Dislike = video.dislikedBy.length;

    await video.save();

    return res.status(200).json({
      message: alreadyDisliked ? "Dislike removed." : "Video disliked.",
      result: {
        Like: video.Like,
        Dislike: video.Dislike,
        isLiked: false,
        isDisliked: !alreadyDisliked,
      },
    });
  } catch (error) {
    console.error("Dislike Video Error:", error);

    return res.status(500).json({
      message: "Unable to dislike video.",
      error: error.message,
    });
  }
};

// GET USER VIDEO REACTION
export const getVideoReaction = async (req, res) => {
  try {
    const { videoId, userId } = req.params;

    const video = await Video.findById(videoId);

    if (!video) {
      return res.status(404).json({
        message: "Video not found.",
      });
    }

    return res.status(200).json({
      message: "Reaction fetched successfully.",
      result: {
        Like: video.Like,
        Dislike: video.Dislike,
        isLiked: video.likedBy.includes(userId),
        isDisliked: video.dislikedBy.includes(userId),
      },
    });
  } catch (error) {
    console.error("Get Reaction Error:", error);

    return res.status(500).json({
      message: "Unable to fetch reaction.",
      error: error.message,
    });
  }
};
