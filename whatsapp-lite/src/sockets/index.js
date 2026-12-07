import ConversationModel from "../models/conversation.model.js";
import MessageModel from "../models/message.model.js";
import ApiError from "../utils/ApiError.js";

export const registerSocket = (io) => {
  io.on("connect", (socket) => {
    let userId = socket.handshake.auth.id;

    socket.user = { id: userId };
    socket.join(userId);

    socket.on("message:send", async (data) => {
      let { conversationId, text } = data;
      let me = socket.user.id;

      let conversation = await ConversationModel.findOne({
        _id: conversationId,
        members: me,
      });

      if (!conversation) throw new ApiError("Invalid request", 401);

      let message = await MessageModel.create({
        conversation: conversationId,
        text,
        sender: me,
      });

      let members = conversation.members.map((id) => id);

      socket.to(members).emit("message:new", message);
    });
  });
};
