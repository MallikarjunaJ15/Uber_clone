import jwt from "jsonwebtoken";
import userModel from "../models/user.model.js";
import blackListTokenModel from "../models/blackListToken.js";
import captainModel from "../models/captain.model.js";

export const isAuthenticatedUser = async (req, res, next) => {
  try {
    const token =
      req.cookies?.token ||
      (req.headers.authorization &&
      req.headers.authorization.toLowerCase().startsWith("bearer ")
        ? req.headers.authorization.split(" ")[1]
        : null);
    if (!token) {
      return res.status(401).json({ message: "User not authenticated" });
    }
    const isBlackListed = await blackListTokenModel.findOne({ token });
    if (isBlackListed) {
      return res.status(401).json({ message: "Token has been blacklisted" });
    }

    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    const user = await userModel.findById(decoded._id);

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error("Auth Middleware Error:", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const isAuthenticatedCaptain = async (req, res, next) => {
  const token =
    req.cookies?.token ||
    (req.headers.authorization &&
    req.headers.authorization.toLowerCase().startsWith("bearer ")
      ? req.headers.authorization.split(" ")[1]
      : null);

  if (!token) {
    return res.status(401).json({ message: "Captain not authenticated" });
  }
  const isBlackListed = await blackListTokenModel.findOne({ token });
  if (isBlackListed) {
    return res.status(401).json({ message: "Token has been blacklisted" });
  }
  try {
    const decoded = await jwt.verify(token, process.env.SECRET_KEY);
    const captain = await captainModel.findById(decoded._id);
    if (!captain) {
      return res.status(401).json({ message: "Captain not found" });
    }

    req.captain = captain;
    next();
  } catch (error) {
    console.error("Auth Middleware Error:", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};
