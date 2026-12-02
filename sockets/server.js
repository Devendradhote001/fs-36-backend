const app = require("./src/app");

const { createServer } = require("http");
const { Server } = require("socket.io");

const httpServer = createServer(app);

const io = new Server(httpServer);

io.on("connect", (socket) => {
  console.log("user connect", socket.id);

  socket.on("join", (username) => {
    socket.username = username;
    socket.emit("joined", username);
  });

  socket.on("chat", (msg) => {
    socket.broadcast.emit("chat", { from: socket.username, msg });
  });
});

httpServer.listen(3000, () => {
  console.log("Server is running on port 3000");
});

// on - listen
// emit - speak
// broadcast - sabhi connected sockets ko btao
// join - group join
