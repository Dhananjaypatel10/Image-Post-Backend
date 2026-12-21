import { Request, Response } from "express";
import postModel from "../models/file.model.js";
import { uploadImage } from "../services/storage.service.js";

export const Create = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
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

    // Upload image to ImageKit
    const result = await uploadImage(image.buffer);

    // Save URL and caption in MongoDB
    const newPost = await postModel.create({
      image: result.url,
      caption: caption.trim()
    });

    res.status(201).json({
      success: true,
      message: "Image uploaded successfully!",
      data: newPost
    });

  } catch (error) {
    console.error("CREATE POST ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Image upload failed"
    });
  }
};