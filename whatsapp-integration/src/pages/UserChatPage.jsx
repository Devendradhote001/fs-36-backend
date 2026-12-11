import React, { useState } from "react";
import { useParams } from "react-router";
import {
  ArrowLeft,
  Send,
  Paperclip,
  Smile,
  MoreVertical,
  Phone,
  Video,
  UserRound,
} from "lucide-react";
import api from "../config/api";
import { useEffect } from "react";
import connectSocket from "../config/socket";
import { nanoid } from "nanoid";
import { useSelector } from "react-redux";

const UserChatPage = () => {
  const { user } = useSelector((store) => store.auth);
  const { receiver_id } = useParams();

  const [message, setMessage] = useState("");
  const [receiver, setReceiver] = useState({});

  const [conversationId, setConversationId] = useState(null);
  const [messages, setMessages] = useState([]);
  console.log("this is messages container", messages);

  useEffect(() => {
    connectSocket.connect();

    connectSocket.on("message:new", (data) => {
      console.log("message recived", data);
      setMessages((prev) => [...prev, data]);
    });
  }, []);

  let openChat = async () => {
    try {
      let res = await api.post("/api/conversations", { userId: receiver_id });
      console.log(res.data.conversation_id);
      setConversationId(res.data.conversation_id);
    } catch (error) {
      console.log("error in open chat api", error);
    }
  };

  let getAllMessages = async () => {
    try {
      let res = await api.get(`/api/conversations/${conversationId}/messages`);
      console.log("this is all messages", res);
      setMessages((prev) => [...prev, res.data.data[0]]);
    } catch (error) {
      console.log("error in messages", error);
    }
  };

  useEffect(() => {
    connectSocket.on("connect", () => {
      console.log("user connected to socket");
    });
  }, []);

  let getSingleUser = async () => {
    try {
      let res = await api.get(`/api/users/${receiver_id}`);
      console.log(res);
      setReceiver(res.data.data);
    } catch (error) {
      console.log("error in single user api", error);
    }
  };

  useEffect(() => {
    getSingleUser();
    openChat();
    if (conversationId) {
      getAllMessages();
    }
  }, [conversationId]);

  // Dummy messages

  const handleSendMessage = (e) => {
    e.preventDefault();

    if (!message.trim()) return;

    setMessages((prev) => [
      ...prev,
      {
        sender: "current_user",
        text: message,
        createdAt: Date.now(),
        _id: nanoid(),
      },
    ]);

    connectSocket.emit("message:send", {
      conversationId: conversationId,
      text: message,
      clientId: nanoid(),
      receiverId: receiver_id,
    });

    // connectSocket.on("message:new", (msg) => {
    //   console.log("new message", msg);
    // });

    setMessage("");
  };

  return (
    <div className="h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl h-[90vh] bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col">
        {/* Chat Header */}
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button className="text-gray-500 hover:text-indigo-600">
              <ArrowLeft size={22} />
            </button>

            <div className="relative">
              <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
                <UserRound size={25} />
              </div>

              <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
            </div>

            <div>
              <h2 className="font-bold text-gray-800">{receiver.username}</h2>

              <p className="text-xs text-green-600">Online</p>
            </div>
          </div>

          <div className="flex items-center gap-5 text-gray-500">
            <button className="hover:text-indigo-600">
              <Phone size={20} />
            </button>

            <button className="hover:text-indigo-600">
              <Video size={21} />
            </button>

            <button className="hover:text-indigo-600">
              <MoreVertical size={22} />
            </button>
          </div>
        </div>

        {/* Receiver ID */}
        <div className="px-6 py-2 bg-gray-50 border-b text-xs text-gray-400">
          Receiver ID: {receiver_id}
        </div>

        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5 bg-gray-50">
          <div className="text-center">
            <span className="text-xs text-gray-400 bg-white px-4 py-2 rounded-full shadow-sm">
              Today
            </span>
          </div>

          {messages.map((msg) => {
            const isSent = msg.sender === "current_user";

            return (
              <div
                key={msg._id}
                className={`flex ${isSent ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[75%] px-4 py-3 rounded-2xl shadow-sm ${
                    isSent
                      ? "bg-indigo-600 text-white rounded-br-none"
                      : "bg-white text-gray-800 rounded-bl-none"
                  }`}
                >
                  <p className="text-sm leading-6">{msg.text}</p>

                  <p
                    className={`text-[10px] text-right mt-2 ${
                      isSent ? "text-indigo-200" : "text-gray-400"
                    }`}
                  >
                    {msg.createdAt}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Message Input */}
        <form
          onSubmit={handleSendMessage}
          className="p-4 border-t border-gray-200 bg-white"
        >
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="text-gray-400 hover:text-indigo-600"
            >
              <Paperclip size={22} />
            </button>

            <button
              type="button"
              className="text-gray-400 hover:text-indigo-600"
            >
              <Smile size={22} />
            </button>

            <input
              type="text"
              placeholder="Type your message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="flex-1 bg-gray-100 rounded-full px-5 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
            />

            <button
              type="submit"
              disabled={!message.trim()}
              className="w-12 h-12 flex items-center justify-center rounded-full bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50 transition"
            >
              <Send size={19} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserChatPage;
