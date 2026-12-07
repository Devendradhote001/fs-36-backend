import express from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import {
  getMessagesController,
  openChatController,
} from "../controllers/conversation.controller.js";

const router = express.Router();

router.post("/", authMiddleware, openChatController);
router.get("/:convId/messages", authMiddleware, getMessagesController);

export default router;
