import mongoose from "mongoose";

const videoSchema = new mongoose.Schema(
  {
    videotitle: {
      type: String,
      required: true,
    },

    filename: {
      type: String,
      required: true,
    },

    filetype: {
      type: String,
      default: "video/mp4",
    },

    filepath: {
      type: String,
      required: true,
    },

    filesize: {
      type: Number,
      default: 0,
    },

    videochanel: {
      type: String,
      default: "YourTube Channel",
    },

    Like: {
      type: Number,
      default: 0,
    },

    Dislike: {
      type: Number,
      default: 0,
    },

    likedBy: {
      type: [String],
      default: [],
    },

    dislikedBy: {
      type: [String],
      default: [],
    },

    views: {
      type: Number,
      default: 0,
    },

    uploader: {
      type: String,
      required: true,
    },

    isShort: {
      type: Boolean,
      default: false,
    },

    thumbnail: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("videofiles", videoSchema);
