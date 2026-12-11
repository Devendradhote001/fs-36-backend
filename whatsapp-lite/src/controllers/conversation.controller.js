import ConversationModel from "../models/conversation.model.js";
import MessageModel from "../models/message.model.js";
import UserModel from "../models/user.model.js";
import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHanlder.js";

export const openChatController = asyncHandler(async (req, res) => {
  let me = req.user._id;
  let other = req.body.userId;

  let otherUser = await UserModel.findById(other);

  let directKey = [String(me), String(other)].sort().join("_");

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
      returnDocument: "after",
    },
  );

  console.log("in conv", conversations);

  await conversations.save();

  return res.status(200).json({
    message: "Conversation fetched",
    conversation_id: conversations._id,
  });
});

// setOnInsert -> if exists then ignore, if not then create

export const getMessagesController = asyncHandler(async (req, res) => {
  let { convId } = req.params;

  let limit = Number(req.query.limit) || 30;

  let conversation = await ConversationModel.find({
    _id: convId,
    members: req.user._id,
  });

  if (!conversation) throw new ApiError("Conversation not found", 404);

  let messages = await MessageModel.find({ conversation: convId })
    .limit(limit)
    .sort({ createdAt: -1 });

  return res.status(200).json({
    message: "Messages fetched with this conversation",
    data: messages.reverse(),
  });
});


// group messages

// aggregation pipeline
// docker
// devops concept
// deployment
// live