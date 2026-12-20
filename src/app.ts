import express from "express";
import cors from "cors";
import authRoutes from "../src/routes/post.routes"
import path from "node:path";
const app = express();

app.use(express.json()); //readble 

app.use(cors())
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));
app.use("/api", authRoutes)

app.get("/", (req, res) => {
  console.log("Geeting API calls")
  res.status(200).json({
    success: true,
    message: "Welcome to Node Server !!"
  });
});





export default app;