import mongoose from "mongoose";
import { MONGO_URL } from "./dotenv.js";
import dns from "node:dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

async function connectDB() {
    try {
        await mongoose.connect(MONGO_URL);
        console.log("MongoDB Connected Successfully!");
    } catch (error) {
        console.log("Database Connection Failed!", error);
        throw error;
    }
}

export default connectDB;