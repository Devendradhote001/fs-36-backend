import dotenv from "dotenv";
dotenv.config();
import httpServer from "./src/app.js";
import connectDb from "./src/config/db.js";

connectDb();

httpServer.listen(3000, () => {
  console.log("server is running on port 3000");
});
