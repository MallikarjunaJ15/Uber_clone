import {
  getAddressCoordinate,
  getAutoCompleteSuggestionsService,
} from "../services/maps.service.js";
import { validationResult } from "express-validator";
import { getDistanceTimeService } from "../services/maps.service.js";
export const getCoordinates = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(400).json({ message: "Invalid address" });

  const { address } = req.query;
  try {
    const coordinates = await getAddressCoordinate(address);
    console.log("Address:", address);
    console.log("Coordinates from Nominatim:", coordinates);
    return res.status(200).json(coordinates);
  } catch (err) {
    res.status(500).json({ message: "Unable to fetch coordinates" });
  }
};

export const getDistanceTime = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { origin, destination } = req.query;

    if (!origin || !destination) {
      return res
        .status(400)
        .json({ message: "Origin and Destination are required" });
    }

    const result = await getDistanceTimeService(origin, destination);

    return res.status(200).json({
      distance: result.distance,
      duration: result.duration,
    });
  } catch (error) {
    console.error("Error in getDistanceTimeController:", error.message);
    res.status(500).json({ message: "Failed to get distance and time" });
  }
};

export const getAutoCompleteSuggestions = async (req, res) => {
  try {
    const { input } = req.query;
    const suggestions = await getAutoCompleteSuggestionsService(input);
    return res.status(200).json({ suggestions });
  } catch (error) {
    console.error(
      "Error in getAutoCompleteSuggestionsController:",
      error.message
    );
    res.status(500).json({ message: "Failed suggest" });
  }
};
