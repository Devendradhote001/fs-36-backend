import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    conversation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Conversation",
      required: true,
    },
    text: {
      type: String,
      required: true,
    },
    deliverTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    readBy: {
      type: Boolean,
      default: false,
    },
    clientId: {
      type: String,
    },
  },
  {
    timestamps: true,
  },
);

messageSchema.index(
  { sender: 1, clientId: 1 },
  { unique: true, partialFilterExpression: { clientId: { $type: "string" } } },
);

const MessageModel = mongoose.model("Message", messageSchema);
export default MessageModel;
