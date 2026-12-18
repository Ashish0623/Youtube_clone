import mongoose from "mongoose";

const commentSchema = new mongoose.Schema(
  {
    commentbody: {
      type: String,
      required: true,
      trim: true,
    },

    usercommented: {
      type: String,
      required: true,
    },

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
  { timestamps: true },
);

export default mongoose.model("comment", commentSchema);
