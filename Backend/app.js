import express from "express";
import dotenv from "dotenv";
import connectToDb from "./db/db.js";
import userRoutes from "./routes/user.routes.js";
import captainRoutes from "./routes/captain.routes.js";
import mapRoutes from "./routes/maps.routes.js";
import rideRoutes from "./routes/ride.routes.js";
import cors from "cors";
import cookieParser from "cookie-parser";
dotenv.config();
const app = express();
connectToDb();
const corsOption = {
  origin: ["http://localhost:5173", "https://pz7pngr3-5173.inc1.devtunnels.ms"],
  credentials: true,
};
app.use(cors(corsOption));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use("/users", userRoutes);
app.use("/captains", captainRoutes);
app.use("/maps", mapRoutes);
app.use("/ride", rideRoutes);
app.get("", (req, res) => {
  res.send("hello world");
});

export default app;
