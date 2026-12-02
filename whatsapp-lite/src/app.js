import express from "express";
import { Server } from "socket.io";
import { createServer } from "http";

const app = express();

let httpServer = createServer(app);
let io = new Server(httpServer, {
  cors: "*",
});

io.on("connect", (socket) => {
  console.log("user connected", socket.id);
});

export default httpServer;
