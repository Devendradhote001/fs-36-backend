const app = require("./src/app");

const { createServer } = require("http");
const { Server } = require("socket.io");

const httpServer = createServer(app);

const io = new Server(httpServer);

io.on("connect", (socket) => {
  console.log("user connected", socket.id);

  socket.on("join", (name) => {
    socket.name = name;
    socket.broadcast.emit("join", socket.name);
  });

  socket.on("chat", (msg) => {
    console.log("received", msg);
    io.broadcast.emit("chat", msg);
  });
});

httpServer.listen(3000, () => {
  console.log("Server is running on port 3000");
});

// on - listen
// emit - speak
// broadcast - sabhi connected sockets ko btao
// join - group join
