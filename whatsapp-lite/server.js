import dotenv from "dotenv";
dotenv.config();
import httpServer from "./src/app.js";
import connectDb from "./src/config/db.js";

connectDb();

httpServer.listen(4000, () => {
  console.log("server is running on port 4000");
});
