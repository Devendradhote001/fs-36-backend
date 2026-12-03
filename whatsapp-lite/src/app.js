import express from "express";
import { Server } from "socket.io";
import { createServer } from "http";
import errorMiddleware from "./middlewares/error.middleware.js";
import messageRoutes from "./routes/message.routes.js";
import conversationRoutes from "./routes/conversation.routes.js";
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";

const app = express();

let httpServer = createServer(app);
let io = new Server(httpServer, {
  cors: "*",
});

io.on("connect", (socket) => {
  console.log("user connected", socket.id);

  socket.on("join", (name) => {
    console.log(name);
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/message", messageRoutes);
app.use("/api/conversation", conversationRoutes);

app.use(errorMiddleware);

export default httpServer;
