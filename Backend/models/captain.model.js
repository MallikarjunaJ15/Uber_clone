import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
const captainSchema = new mongoose.Schema({
  fullname: {
    firstname: {
      type: String,
      required: true,
      minLength: [3, "Firstname shoudl be atleast 3 characters long"],
    },
    lastname: {
      type: String,
    },
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowerCase: true,
  },
  password: {
    type: String,
    required: true,
    select: false,
    minLength: [4, "Password must atleast 4 characters long"],
  },
  socketId: {
    type: String,
  },
  status: {
    type: String,
    enum: ["Available", "notAvailable"],
    default: "notAvailable",
  },
  vehicle: {
    color: {
      type: String,
      required: true,
      minLength: [3, "Color must be atleast 3 characters long"],
    },
    plate: {
      type: String,
      required: true,
      minLength: [3, "Plate must be atleast 3 characters long"],
    },
    capacity: {
      type: Number,
      required: true,
      minLength: [1, "Capacity must be atleat 1"],
    },
    vehicleType: {
      type: String,
      required: true,
      enum: ["bike", "car", "auto"],
    },
  },
  location: {
    type: {
      type: String,
      enum: ["Point"],
    },
    coordinates: {
      type: [Number],
    },
  },
});
captainSchema.index({ location: "2dsphere" });
captainSchema.methods.generateAuthToken = function () {
  const token = jwt.sign({ _id: this.id }, process.env.SECRET_KEY, {
    expiresIn: "24h",
  });
  return token;
};
captainSchema.methods.comparePassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};
captainSchema.statics.hashPassword = async (password) => {
  return await bcrypt.hash(password, 10);
};

const captainModel = mongoose.model("captain", captainSchema);
export default captainModel;
