import { Router } from "express";
import { Create } from "../controllers/create.js";
import { Posts } from "../controllers/post.js";
import { Login, register } from "../controllers/Register.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import userModel from "../models/auth.model.js"
import upload from "../middleware/upload.js";

const routes = Router()

//Public
routes.post("/register", register);
routes.post("/login", Login);
//Protected
routes.post("/create", authMiddleware, upload.single("image"), Create)
routes.get("/post", authMiddleware, Posts)

//profile
routes.get("/profile", authMiddleware, async (req, res) => {
  const activeUser = await userModel.findById(req.user?.userId);
  if (!activeUser) {
    return res.status(401).json({
      success: false,
      message: "Users not Found!!"
    })
  }
  return res.status(200).json({
    success: true,
    message: "Fetch Users Successfully!",
    users: activeUser
  })

})
export default routes;