import express from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { openChatController } from "../controllers/conversation.controller.js";

const router = express.Router();

router.post('/', authMiddleware, openChatController )

export default router;
