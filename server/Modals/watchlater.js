import mongoose from "mongoose";

const watchLaterSchema = new mongoose.Schema(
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
  },
  {
    timestamps: true,
  },
);

// Same user ek video ko ek hi baar save kar sake
watchLaterSchema.index({ userid: 1, videoid: 1 }, { unique: true });

export default mongoose.model("watchlater", watchLaterSchema);
