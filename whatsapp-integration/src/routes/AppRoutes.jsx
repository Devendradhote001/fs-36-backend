import React, { useEffect } from "react";
import { Route, Routes, useNavigate } from "react-router";
import UsersListPage from "../pages/UsersListPage";
import UserChatPage from "../pages/UserChatPage";
import RegisterPage from "../pages/RegisterPage";
import LoginPage from "../pages/LoginPage";
import ProtectedRoutes from "./ProtectedRoutes";
import api from "../config/api";
import { useDispatch } from "react-redux";
import { addUser } from "../features/authSlice";

const AppRoutes = () => {
  let dispatch = useDispatch();
  let navigate = useNavigate();

  let getHydrateUser = async () => {
    try {
      let res = await api.get("/api/auth/me");
      console.log("hydration", res);
      dispatch(addUser(res.data.data));
      navigate("/");
    } catch (error) {
      console.log("error while hydration", error);
    }
  };

  useEffect(() => {
    getHydrateUser();
  }, []);
  return (
    <Routes>
      <Route index path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route
        path="/"
        element={
          <ProtectedRoutes>
            <UsersListPage />
          </ProtectedRoutes>
        }
      />
      <Route
        path="/chat/:receiver_id"
        element={
          <ProtectedRoutes>
            <UserChatPage />
          </ProtectedRoutes>
        }
      />
    </Routes>
  );
};

export default AppRoutes;
