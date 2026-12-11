import UserModel from "../models/user.model.js";
import asyncHandler from "../utils/asyncHanlder.js";

export const getAllUsersController = asyncHandler(async (req, res) => {
  let allUsers = await UserModel.find({ _id: { $ne: req.user._id } });

  return res.status(200).json({
    success: true,
    message: "All users fetched",
    data: allUsers,
  });
});

export const getSingleUserController = asyncHandler(async (req, res) => {
  let user_id = req.params.id;

  let user = await UserModel.findById(user_id);

  return res.status(200).json({
    success: true,
    message: "user fetched",
    data: user,
  });
});
