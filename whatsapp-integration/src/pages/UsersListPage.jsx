import React from "react";
import { useEffect } from "react";
import connectSocket from "../config/socket";
import api from "../config/api";
import { useState } from "react";
import UserCard from "../components/UserCard";

const UsersListPage = () => {
  const [users, setUsers] = useState([]);

  let getAllUsers = async () => {
    try {
      let res = await api.get("/api/users");
      console.log(res);
      setUsers(res.data.data);
    } catch (error) {
      console.log("error in all user api", error);
    }
  };

  useEffect(() => {
    connectSocket.on("connect", () => {
      console.log("user connected to socket");
    });

    getAllUsers();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Users</h1>
          <p className="text-gray-500 mt-2">
            Connect and chat with other users.
          </p>
        </div>

        {/* Users Count */}
        <div className="mb-6">
          <p className="text-sm text-gray-600">
            Total Users:{" "}
            <span className="font-bold text-indigo-600">{users.length}</span>
          </p>
        </div>

        {/* Users Grid */}
        {users.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {users.map((user) => (
              <UserCard key={user._id} user={user} />
            ))}
          </div>
        ) : (
          <div className="bg-white border border-gray-200 rounded-xl p-12 text-center">
            <h2 className="text-lg font-semibold text-gray-700">
              No users found
            </h2>
            <p className="text-gray-500 text-sm mt-2">
              Users will appear here once available.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default UsersListPage;
