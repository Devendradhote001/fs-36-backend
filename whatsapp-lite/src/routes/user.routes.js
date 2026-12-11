import express from "express";
import {
  getAllUsersController,
  getSingleUserController,
} from "../controllers/user.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/", authMiddleware, getAllUsersController);
router.get("/:id", getSingleUserController);

export default router;
