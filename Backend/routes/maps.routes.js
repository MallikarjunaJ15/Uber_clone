import express from "express";
import { isAuthenticatedUser } from "../middleware/isAuthenticated.middleware.js";
import {
  getAutoCompleteSuggestions,
  getCoordinates,
  getDistanceTime,
} from "../controllers/map.controller.js";
import { query } from "express-validator";
const router = express.Router();

router.get(
  "/get-coordinates",
  query("address").isString().isLength({ min: 3 }),
  isAuthenticatedUser,
  getCoordinates
);

router.get(
  "/get-distance-time",
  [
    query("origin").isString().isLength({ min: 3 }),
    query("destination").isString().isLength({ min: 3 }),
  ],
  getDistanceTime
);
export default router;
router.get(
  "/get-suggestions",
  query("input").isString().isLength({ min: 3 }),
  isAuthenticatedUser,
  getAutoCompleteSuggestions
);
