import { Request, Response } from "express";
import { JWT_SECRET } from "../config/dotenv.js";
import userModel from "../models/auth.model.js";
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"


export const register = async (req: Request, res: Response) => {
  try {

    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'All Fields Required!!'
      })
    }

    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        success: true,
        message: "Email already exists"
      })
    }
    const hashPassword = await bcrypt.hash(password, 10);

    const addUser = await userModel.create({
      name,
      email,
      password: hashPassword
    })

    return res.status(201).json({
      success: true,
      message: "Registration successfully",
      users: {
        id: addUser._id,
        name: addUser.name,
        email: addUser.email
      }
    });
  }

  catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error...."
    })
  }
};

//Login

export const Login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields Required.."
      })
    }

    const existingUser = await userModel.findOne({ email })
    if (!existingUser) {
      return res.status(401).json({
        success: false,
        message: "Please Register First..."
      })
    }

    const isPassword = await bcrypt.compare(password, existingUser?.password as string)

    if (!isPassword) {
      return res.status(401).json({
        success: false,
        message: "Invalid Password!!.."
      })
    }

    const token = jwt.sign({ userId: existingUser._id }, JWT_SECRET)

    return res.status(200).json({
      success: true,
      message: "Login Successfully...",
      users: {
        name: existingUser.name,
        email: existingUser.email
      },
      token
    });
  }

  catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error!!!!!!"
    });
  }
}