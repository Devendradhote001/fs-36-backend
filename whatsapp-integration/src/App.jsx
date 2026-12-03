import React from "react";
import { io } from "socket.io-client";

const App = () => {
  let socket = io("http://localhost:3000", {
    autoConnect: true,
  });

  socket.on("connect", () => {
    socket.emit("join", "Raghav");
  });

  return (
    <div>
      <h1>Hello</h1>
    </div>
  );
};

export default App;
