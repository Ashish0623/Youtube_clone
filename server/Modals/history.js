import mongoose from "mongoose";

const historySchema = new mongoose.Schema(
  {
    userid: {
      type: String,
      required: true,
    },

    videoid: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "videofiles",
      required: true,
    },

    watchedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
);

// Same user ke same video ki duplicate history nahi banegi.
historySchema.index({ userid: 1, videoid: 1 }, { unique: true });

export default mongoose.model("history", historySchema);
