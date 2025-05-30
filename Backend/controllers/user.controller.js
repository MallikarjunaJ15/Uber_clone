import userModel from "../models/user.model.js";
import { createUser } from "../services/user.service.js";
import { validationResult } from "express-validator";
export const registerUser = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const { fullname, email, password } = req.body;

  const existingEmail = await userModel.findOne({ email });
  if (existingEmail) {
    res.status(404).json({
      message: "Email already taken",
    });
  }

  const existingUser = await userModel.findOne({
    firstname: fullname.firstname,
  });
  if (existingUser) {
    res.status(404).json({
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
  res.status(201).json({
    token,
    user,
  });
};
