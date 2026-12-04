import React from "react";
import { Route, Routes } from "react-router";
import UsersListPage from "../pages/UsersListPage";
import UserChatPage from "../pages/UserChatPage";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<UsersListPage />} />
      <Route path="/chat/:receiver_id" element={<UserChatPage />} />
    </Routes>
  );
};

export default AppRoutes;
