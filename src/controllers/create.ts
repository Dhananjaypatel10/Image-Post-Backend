import path from "node:path"
import multer from "multer"
import fs from "node:fs";
import { Request, Response } from "express"
import postModel from "../models/file.model.js";

// Create uploads folder automatically
const uploadDir = path.join(process.cwd(), "uploads");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}
const storage = multer.diskStorage({
  destination: (req: Request, file: Express.Multer.File, cb: (error: Error | null, filename: string) => void) => {
    cb(null, uploadDir)
  },

  filename: (req: Request, file: Express.Multer.File, cb: (error: Error | null, filename: string) => void) => {
    const newName = Date.now() + path.extname(file.originalname);
    cb(null, newName)
  }
})

const fileFilter = (req: Request, file: Express.Multer.File, cb: (error: Error | null, acceptFile?: boolean) => void) => {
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

export const Create = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    console.log("Create API Called");
    console.log("Uploaded File:", req.file);
    console.log("Caption:", req.body.caption);

    const image = req.file;
    const caption = req.body.caption;

    if (!image) {
      res.status(400).json({
        success: false,
        message: "Image is required"
      });
      return;
    }

    if (!caption || !caption.trim()) {
      res.status(400).json({
        success: false,
        message: "Caption is required"
      });
      return;
    }

    const newPost = await postModel.create({
      image: `/uploads/${image.filename}`,
      caption: caption.trim()
    });

    console.log("Post Saved:", newPost);

    res.status(201).json({
      success: true,
      message: "Image uploaded successfully!",
      data: newPost
    });

  } catch (error) {
    console.error("CREATE POST ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Image upload failed",
      error: error instanceof Error ? error.message : "Unknown error"
    });
  }
};
