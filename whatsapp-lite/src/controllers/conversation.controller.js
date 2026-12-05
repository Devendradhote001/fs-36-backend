import ConversationModel from "../models/conversation.model";
import UserModel from "../models/user.model.js";
import asyncHandler from "../utils/asyncHanlder.js";

export const openChatController = asyncHandler(async (req, res) => {
  let me = req.user._id;
  let other = req.body.userId;

  let otherUser = await UserModel.findById(other).select(
    "username",
    "lastSeen",
  );

  let directKey = String(me) + String(other);

  let conversations = await ConversationModel.findOneAndUpdate(
    { directKey },
    {
      $setOnInsert: {
        type: "direct",
        members: [me, other],
        name: "xyz",
        directKey,
      },
    },
    {
      upsert: true,
    },
  );

  return res.status(200).json({
    message: "Conversation fetched",
    conversation_id: conversations._id,
  });
});

// setOnInsert -> if exists then ignore, if not then create
