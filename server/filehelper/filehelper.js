import multer from "multer";
import fs from "fs";
import path from "path";

fs.mkdirSync("uploads", { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() +
      "-" +
      Math.round(Math.random() * 1e9) +
      path.extname(file.originalname).toLowerCase();

    cb(null, uniqueName);
  },
});

const fileFilter = (req, file, cb) => {
  if (file.fieldname === "file") {
    if (file.mimetype === "video/mp4") {
      return cb(null, true);
    }

    return cb(new Error("Only MP4 video files are allowed."));
  }

  if (file.fieldname === "thumbnail") {
    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (allowedTypes.includes(file.mimetype)) {
      return cb(null, true);
    }

    return cb(new Error("Thumbnail must be JPG, PNG or WEBP."));
  }

  cb(new Error("Unexpected file field."));
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 100 * 1024 * 1024,
  },
});

export default upload;
