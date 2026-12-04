import express from "express";
import {
  getAllUsersController,
  getSingleUserController,
} from "../controllers/user.controller.js";

const router = express.Router();

router.get("/", getAllUsersController);
router.get("/:id", getSingleUserController);

export default router;
