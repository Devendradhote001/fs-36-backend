import dotenv from "dotenv";
dotenv.config();
import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHanlder.js";
import jwt from "jsonwebtoken";
import UserModel from "../models/user.model.js";

export const authMiddleware = asyncHandler(async (req, res, next) => {
  let token = req.cookies.accessToken;

  if (!token) throw new ApiError("token not found", 401);

  let decode = jwt.verify(token, process.env.JWT_SECRET_KEY);

  let user = await UserModel.findById(decode.id);

  req.user = user;
  next();
});
