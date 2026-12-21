import jwt from "jsonwebtoken";
import type { Request, Response, NextFunction } from "express";
import { JWT_SECRET } from "../config/dotenv.js";

export const authMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {

  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      res.status(401).json({
        success: false,
        message: "Token is required"
      });
      return;
    }

    const decodedToken = jwt.verify(token, JWT_SECRET);

    if (
      typeof decodedToken === "string" ||
      typeof decodedToken.userId !== "string"
    ) {
      res.status(401).json({
        success: false,
        message: "Invalid Token"
      });
      return;
    }

    req.user = { userId: decodedToken.userId };

    next();

  } catch (error) {
    res.status(401).json({
      success: false,
      message: "Unauthorized User"
    });
  }
};