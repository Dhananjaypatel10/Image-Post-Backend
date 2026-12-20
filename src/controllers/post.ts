import app from "../app";
import postModel from "../models/file.model";

export const Posts = async (req, res) => {
  const image = await postModel.find();

  res.status(201).json({
    success: true,
    message: "Image fetch Successfully!!",
    image
  })
}
