import React from "react";
import { io } from "socket.io-client";

const App = () => {
  let socket = io({
    origin: "http://localhost:3000",
  });

  return (
    <div>
      <h1>Hello</h1>
    </div>
  );
};

export default App;
