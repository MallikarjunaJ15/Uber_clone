import express from "express";
import {
  getUserProfile,
  login,
  logout,
  registerUser,
} from "../controllers/user.controller.js";
import { body } from "express-validator";
import { isAuthenticatedUser } from "../middleware/isAuthenticated.middleware.js";
const router = express.Router();
router.post(
  "/register",
  [
    body("email").isEmail().withMessage("invalid Email"),
    body("fullname.firstname")
      .isLength({ min: 3 })
      .withMessage("First name must be atleast 3 character long"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be atleast 6 character long"),
  ],
  registerUser
);

router.post(
  "/login",
  [
    body("email").isEmail().withMessage("Invalid Email"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be atleast 6 character long"),
  ],
  login
);

router.get("/profile", isAuthenticatedUser, getUserProfile);

router.get("/logout", isAuthenticatedUser, logout);
export default router;
