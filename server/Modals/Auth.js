import mongoose from "mongoose";

const userschema = new mongoose.Schema({
  uid: {
    type: String,
    required: true,
    unique: true,
  },

  email: {
    type: String,
    required: true,
  },

  name: {
    type: String,
  },

  channelname: {
    type: String,
  },

  description: {
    type: String,
  },

  image: {
    type: String,
  },

  joindeon: {
    type: Date,
    default: Date.now,
  },

  handle: {
    type: String,
  },

  channelimage: {
    type: String,
  },

  // Users who subscribed to this channel
  subscribers: {
    type: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
      },
    ],
    default: [],
  },

  // Channels this user has subscribed to
  subscriptions: {
    type: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
      },
    ],
    default: [],
  },
});

export default mongoose.model("user", userschema);
