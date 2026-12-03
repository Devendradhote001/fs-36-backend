import UserModel from "../models/user.model";
import ApiError from "../utils/ApiError";
import asyncHandler from "../utils/asyncHanlder";

const registerController = asyncHandler(async (req, res) => {
  let { username, password } = req.body;

  if (!username || !password)
    throw new ApiError("username and password is required", 400);

  let isExists = await UserModel.findOne({ username });

  if (isExists) throw new ApiError("user already exists", 409);

  let newUser = await UserModel.create(req.body);
});
