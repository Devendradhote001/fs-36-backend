import { io } from "socket.io-client";

const connectSocket = io("http://localhost:4000", {
  autoConnect: true,
});

export default connectSocket;
