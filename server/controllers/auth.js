import mongoose from "mongoose";
import users from "../Modals/Auth.js";

// LOGIN / REGISTER USER
export const login = async (req, res) => {
  const { uid, email, name, image } = req.body;

  try {
    if (!uid || !email) {
      return res.status(400).json({
        message: "UID and Email are required",
      });
    }

    const existingUser = await users.findOne({ uid });

    if (existingUser) {
      return res.status(200).json({
        message: "User already exists",
        result: existingUser,
      });
    }

    const newUser = await users.create({
      uid,
      email,
      name,
      image,
    });

    return res.status(201).json({
      message: "User registered successfully",
      result: newUser,
    });
  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};

// UPDATE USER PROFILE
export const updateprofile = async (req, res) => {
  const { id } = req.params;
  const { channelname, description } = req.body;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      message: "Invalid user ID",
    });
  }

  try {
    const updatedUser = await users.findByIdAndUpdate(
      id,
      {
        $set: {
          channelname: req.body.channelname,
          handle: req.body.handle,
          description: req.body.description,
          channelimage: req.body.channelimage,
        },
      },
      { new: true, runValidators: true },
    );

    if (!updatedUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json({
      message: "Profile updated successfully",
      result: updatedUser,
    });
  } catch (error) {
    console.error("Update profile error:", error);

    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};
