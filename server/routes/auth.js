import express from "express";
import User from "../Modals/Auth.js";
import { updateprofile } from "../controllers/auth.js";

const router = express.Router();

// Firebase User Sync
router.post("/sync", async (req, res) => {
  try {
    const { uid, name, email, image } = req.body;

    if (!uid || !email) {
      return res.status(400).json({
        message: "UID and email are required",
      });
    }

    const user = await User.findOneAndUpdate(
      { uid },
      {
        $set: {
          name,
          email,
          image,
        },
        $setOnInsert: {
          uid,
        },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
      },
    );

    res.status(200).json(user);
  } catch (error) {
    console.error("User Sync Error:", error);

    res.status(500).json({
      message: "Failed to sync user",
      error: error.message,
    });
  }
});

// Update Profile
router.patch("/update/:id", updateprofile);

export default router;
