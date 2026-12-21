import app from "./src/app.js";
import connectDB from "./src/config/db.js";
import { PORT } from "./src/config/dotenv.js";

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  }
  catch (error) {
    console.log("Server startup failed:", error);
  }


}
startServer();