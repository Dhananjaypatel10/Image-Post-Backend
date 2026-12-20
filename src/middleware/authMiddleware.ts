import { Request, Response, NextFunction } from "express"
import { JWT_SECRET } from "../config/dotenv";
import jwt from "jsonwebtoken"


export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {

  const bearerToken = req.headers.authorization?.split(" ")[1];

  if (!bearerToken) {
    return res.status(401).json({
      success: false,
      message: "Token is Required!!"
    })
  }
  try {
    const decodedToken = jwt.verify(bearerToken, JWT_SECRET)
    req.user = { userId: decodedToken.userId };
    next();
  }
  catch (err) {
    return res.status(401).json({
      success: false,
      message: "Invalid or Expired Token"
    })
  }
}