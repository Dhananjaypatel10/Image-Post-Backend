import app from "./src/app.ts";
import connectDB from "./src/config/db.ts";
import { PORT } from "./src/config/dotenv.ts";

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