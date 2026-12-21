import { Request, Response } from "express";
import postModel from "../models/file.model.js";

export const Posts = async (req: Request, res: Response) => {
  const image = await postModel.find();

  res.status(201).json({
    success: true,
    message: "Image fetch Successfully!!",
    image
  })
}
