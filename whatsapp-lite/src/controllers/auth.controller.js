import UserModel from "../models/user.model.js";
import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHanlder.js";
import generateToken from "../utils/token.js";

export const registerController = asyncHandler(async (req, res) => {
  let { username, password } = req.body;

  if (!username || !password)
    throw new ApiError("username and password is required", 400);

  let isExists = await UserModel.findOne({ username });

  if (isExists) throw new ApiError("user already exists", 409);

  let newUser = await UserModel.create(req.body);

  let accessToken = generateToken(
    {
      id: newUser._id,
      username: newUser.username,
    },
    "30min",
  );

  let refreshToken = generateToken(
    {
      id: newUser._id,
    },
    "24h",
  );

  newUser.refreshToken = refreshToken;
  await newUser.save();

  res.cookie("accessToken", accessToken);
  res.cookie("refreshToken", refreshToken);

  return res.status(201).json({
    success: true,
    message: "User created successfully",
    data: newUser,
  });
});

export const loginController = asyncHandler(async (req, res) => {
  let { username, password } = req.body;

  if (!username || !password)
    throw new ApiError("username and password is required", 400);

  let isExists = await UserModel.findOne({ username }).select("+password");

  if (!isExists) throw new ApiError("user not found", 404);

  let checkPass = isExists.comparePass(password);

  if (!checkPass) throw new ApiError("Invalid credentials", 401);

  let accessToken = generateToken(
    {
      id: isExists._id,
      username: isExists.username,
    },
    "30min",
  );

  let refreshToken = generateToken(
    {
      id: isExists._id,
    },
    "24h",
  );

  isExists.refreshToken = refreshToken;
  await isExists.save();

  res.cookie("accessToken", accessToken);
  res.cookie("refreshToken", refreshToken);

  return res.status(201).json({
    success: true,
    message: "User created successfully",
    data: isExists,
  });
});
