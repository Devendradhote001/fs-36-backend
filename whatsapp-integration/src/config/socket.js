import { io } from "socket.io-client";

const connectSocket = io("http://localhost:4000", {
  autoConnect: true,
  auth: { id: "001" },
});

export default connectSocket;
