import { io } from "socket.io-client";
import { store } from "../app/store";

const connectSocket = io("http://localhost:4000", {
  autoConnect: true,
  auth: { id: "6b1953b6bc614be4edaffe36" },
});

export default connectSocket;
