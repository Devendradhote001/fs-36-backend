import ConversationModel from "../models/conversation.model.js";
import MessageModel from "../models/message.model.js";
import ApiError from "../utils/ApiError.js";

const registerSocket = (io) => {
  io.on("connect", (socket) => {
    let userId = socket.handshake.auth.id;

    socket.user = { id: userId };
    socket.join(userId);

    // socket.on("message:send", async ({ conversationId, text }) => {
    //   let me = socket.user.id;

    //   let conversation = await ConversationModel.findOne({
    //     _id: conversationId,
    //     members: me,
    //   });

    //   if (!conversation) throw new ApiError("conversation not found", 404);

    //   let limit = Number(req.query.limit) || 30;

    //   let message = await MessageModel.create({
    //     conversation: conversationId,
    //     text,
    //     sender: me,
    //   })
    //     .limit(limit)
    //     .sort({ createdAt: -1 });
    // });

    // let member = conversation.members.map((id) => id);

    // socket.to(member).emit("message:new", message);
  });
};

export default registerSocket;
