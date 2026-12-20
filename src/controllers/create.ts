import path from "node:path"
import multer from "multer"
import app from "../app";

import fs from "node:fs";
import postModel from "../models/file.model";

// Create uploads folder automatically
const uploadDir = path.join(process.cwd(), "uploads");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir)
  },

  filename: (req, file, cb) => {
    const newName = Date.now() + path.extname(file.originalname);
    cb(null, newName)
  }
})

const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) {
    cb(null, true)
  }
  else {
    cb(new Error("Only images are Allowed"), false);
  }
}
const upload = multer({
  storage,
  fileFilter,
  limits:
  {
    fileSize: 5 * 1024 * 1024 // 5mb
  }
})

export default upload;


export const Create = async (req, res) => {
  const image = req.file
  const caption = req.body.caption;

  const newPost = await postModel.create({
    image: `http://localhost:3000/uploads/${image.filename}`,
    caption
  })
  res.status(201).json({
    success: true,
    message: "Images upload Successfully",
    data: newPost
  })
}