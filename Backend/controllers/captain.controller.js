import captainModel from "../models/captain.model.js";
import { createCaptain } from "../services/captain.service.js";
import { validationResult } from "express-validator";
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
