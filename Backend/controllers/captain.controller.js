import captainModel from "../models/captain.model.js";
import { createCaptain } from "../services/captain.service.js";
import { validationResult } from "express-validator";
import blackListTokenModel from "../models/blackListToken.js";
export const registerCaptain = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const { fullname, email, password, vehicle } = req.body;
  console.log("data", req.body);
  const existingEmail = await captainModel.findOne({ email });
  if (existingEmail) {
    res.status(401).json({ message: "Captaim already exist" });
  }
  const existingUser = await captainModel.findOne({
    firstname: fullname.firstname,
  });
  if (existingUser) {
    res.status(401).json({ message: "User name already taken" });
  }
  const hashedPassword = await captainModel.hashPassword(password);

  const captain = await createCaptain({
    firstname: fullname.firstname,
    lastname: fullname.lastname,
    email,
    password: hashedPassword,
    color: vehicle.color,
    plate: vehicle.plate,
    capacity: vehicle.capacity,
    vehicleType: vehicle.vehicleType,
  });
  const token = captain.generateAuthToken();
  res.status(201).json({ captain, token });
};

export const captainLogin = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ errors: errors.array() });
  }
  const { email, password } = req.body;
  const captain = await captainModel.findOne({ email }).select("+password");
  if (!captain) {
    res.status(401).json({ message: "Account does'nt exists" });
  }
  const isMatch = await captain.comparePassword(password);
  if (!isMatch) {
    res.status(401).json({ message: "Incorrect email or passord" });
  }
  const token = captain.generateAuthToken();
  res.cookie("token", token);
  res.status(200).json({ message: "login successfull", captain, token });
};

export const captainProfile = async (req, res) => {
  res.status(200).json({ captain: req.captain });
};

export const logoutCaptain = async (req, res) => {
  const token = req.cookies?.token || req.headers.authorization?.split("")[1];
  await blackListTokenModel.create({token});
  res.clearCookie("token");
  res.status(200).json({ message: "Logged out successfully" });
};
