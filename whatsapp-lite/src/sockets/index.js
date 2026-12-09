import mongoose from "mongoose";
import ConversationModel from "../models/conversation.model.js";
import MessageModel from "../models/message.model.js";
import ApiError from "../utils/ApiError.js";

const registerSocket = (io) => {
  io.on("connect", (socket) => {
    let userId = socket.handshake.auth.id;
    console.log("user", userId);

    socket.user = { id: userId };
    socket.join(userId);

    socket.on("message:send", async ({ conversationId, text }) => {
      console.log("convers id---->", conversationId, text);
      let me = socket.user.id;

      console.log("runing.....");

      let conversation = await ConversationModel.findOne({
        _id: conversationId,
        members: me,
      });

      console.log("in conv", conversation);

      if (!conversation) throw new ApiError("conversation not found", 404);

      // let limit = Number(req.query.limit) || 30;

      let message = await MessageModel.create({
        conversation: conversationId,
        text,
        sender: me,
      });

      let member = conversation?.members.map((id) => id);

      socket.to(member).emit("message:new", message);
    });
  });
};

export default registerSocket;
