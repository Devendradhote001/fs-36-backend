import express from "express";
import { Server } from "socket.io";
import { createServer } from "http";
import errorMiddleware from "./middlewares/error.middleware.js";
import messageRoutes from "./routes/message.routes.js";
import conversationRoutes from "./routes/conversation.routes.js";
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import registerSocket from "./sockets/index.js";
// import { registerSocket } from "./sockets/index.js";

const app = express();

app.use(cookieParser());
app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

let httpServer = createServer(app);
let io = new Server(httpServer, {
  cors: "*",
});

registerSocket(io);

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/message", messageRoutes);
app.use("/api/conversations", conversationRoutes);

app.use(errorMiddleware);

export default httpServer;
