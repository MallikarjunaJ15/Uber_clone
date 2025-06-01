import express from "express";
import { body } from "express-validator";
import {
  captainLogin,
  captainProfile,
  logoutCaptain,
  registerCaptain,
} from "../controllers/captain.controller.js";
import { isAuthenticatedCaptain } from "../middleware/isAuthenticated.middleware.js";
const router = express.Router();

router.post(
  "/captainsRegister",
  [
    body("email").isEmail().withMessage("invalid email"),
    body("fullname.firstname")
      .isLength({ min: 3 })
      .withMessage("Firstname must be atleast 3 character long"),
    body("password")
      .isLength({ min: 4 })
      .withMessage("Password must be atleast 4 characters long"),
    body("vehicle.color")
      .isLength({ min: 3 })
      .withMessage("Color must be atleast 3 characters long"),
    body("vehicle.plate")
      .isLength({ min: 3 })
      .withMessage("Plate must be atleast 3 characters long"),
    body("vehicle.capacity")
      .isInt({ min: 1 })
      .withMessage("Capacity must be atleast 1"),
    body("vehicle.vehicleType")
      .isIn(["bike", "car", "auto"])
      .withMessage("Invalid vehicle type"),
  ],
  registerCaptain
);

router.post(
  "/captainLogin",
  [
    body("email").isEmail().withMessage("Invalid email"),
    body("password")
      .isLength({ min: 4 })
      .withMessage("Password must be atleast 4 characters long"),
  ],
  captainLogin
);
router.get("/captainProfile", isAuthenticatedCaptain, captainProfile);
router.get("/logoutCaptain", isAuthenticatedCaptain, logoutCaptain);
export default router;
