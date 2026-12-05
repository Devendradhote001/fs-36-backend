import mongoose from "mongoose";

const conversationSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["direct", "group"],
      default: "direct",
    },
    members: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },
    ],
    name: {
      type: String,
      minlength: 3,
      maxlength: 15,
    },
    directKey: {
      type: String,
    },
  },
  {
    timestamps: true,
  },
);

const ConversationModel = mongoose.model("Conversation", conversationSchema);
export default ConversationModel;
