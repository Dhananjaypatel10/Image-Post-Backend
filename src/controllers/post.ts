
import { Request, Response } from "express";
import postModel from "../models/file.model.js";

export const Posts = async (req: Request, res: Response) => {
  try {
    const images = await postModel.find().sort({ _id: -1 });

    return res.status(200).json({
      success: true,
      message: "Images fetched successfully!",
      image: images
    });

  } catch (error) {
    console.error("Fetch Posts Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch images"
    });
  }
};
