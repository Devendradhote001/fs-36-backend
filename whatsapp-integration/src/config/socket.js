import { io } from "socket.io-client";
import { store } from "../app/store";

const connectSocket = io("http://localhost:4000", {
  autoConnect: false,
});

export default connectSocket;
