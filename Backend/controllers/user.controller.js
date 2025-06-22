import userModel from "../models/user.model.js";
import { createUser } from "../services/user.service.js";
import { validationResult } from "express-validator";
import blackListTokenModel from "../models/blackListToken.js";
export const registerUser = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const { fullname, email, password } = req.body;
  const existingEmail = await userModel.findOne({ email });
  if (existingEmail) {
    return res.status(404).json({
      message: "User already exist",
    });
  }
  const existingUser = await userModel.findOne({
    firstname: fullname.firstname,
  });
  if (existingUser) {
    return res.status(404).json({
      message: "User name already taken",
    });
  }

  const tempUser = new userModel();
  const hashPassword = await tempUser.hashPassword(password);

  const user = await createUser({
    firstname: fullname.firstname,
    lastname: fullname.lastname,
    password: hashPassword,
    email,
  });

  const token = user.generateAuthToken();
  return res.status(201).json({
    token,
    user,
  });
};

export const login = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const { email, password } = req.body;

  const user = await userModel.findOne({ email }).select("+password");

  if (!user) {
    return res.status(401).json({ message: "Invalid email or passord" });
  }
  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    return res.status(401).json({ message: "Incorrect email or passord" });
  }
  const token = user.generateAuthToken();
  res
    .cookie("token", token, {
      httpOnly: true,
      sameSite: "strict",
      maxAge: 1000 * 60 * 60 * 24,
    })
    .status(200)
    .json({
      message: "login successful",
      token,
      user,
    });
};

export const getUserProfile = async (req, res) => {
  res.status(200).json(req.user);
};

export const logout = async (req, res) => {
  try {
    const token =
      req.cookies?.token ||
      (req.headers.authorization &&
      req.headers.authorization.toLowerCase().startsWith("bearer ")
        ? req.headers.authorization.split(" ")[1]
        : null);

    if (token) {
      await blackListTokenModel.create({ token });
    }

    res.clearCookie("token");
    res.status(200).json({ message: "Logged Out" });
  } catch (error) {
    console.error("Logout error:", error.message);
    res.status(500).json({ message: "Logout failed" });
  }
};
