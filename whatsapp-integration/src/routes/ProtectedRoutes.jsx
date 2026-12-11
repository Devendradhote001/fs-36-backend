import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router";
import connectSocket from "../config/socket";

const ProtectedRoutes = ({ children }) => {
  let { user } = useSelector((store) => store.auth);

  useEffect(() => {
    connectSocket.connect();
    connectSocket.auth = { id: user?._id };

    return () => {
      connectSocket.disconnect();
    };
  }, [user]);

  if (!user) return <Navigate to={"/login"} />;

  return children;
};

export default ProtectedRoutes;
