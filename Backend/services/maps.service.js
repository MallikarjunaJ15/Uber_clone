import axios from "axios";
import captainModel from "../models/captain.model.js";

export const getAddressCoordinate = async (address) => {
  const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
    address
  )}`;

  try {
    const res = await axios.get(url, {
      headers: {
        "User-Agent": "UberClone/1.0", // Nominatim requires this
      },
    });

    if (res.data && res.data.length > 0) {
      const location = res.data[0]; // pick the first result
      return {
        lat: parseFloat(location.lat),
        lng: parseFloat(location.lon),
      };
    } else {
      throw new Error("No results found");
    }
  } catch (error) {
    console.error("Nominatim error:", error.message);
    throw error;
  }
};

export const getDistanceTimeService = async (origin, destination) => {
  if (!origin || !destination) {
    throw new Error("Origin and Destination are required");
  }

  const API_KEY = process.env.ORS_API_KEY;
  const getCoords = async (place) => {
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
      place
    )}`;
    const res = await axios.get(url, {
      headers: { "User-Agent": "UberClone/1.0" },
    });
    if (res.data.length === 0) throw new Error("Invalid address: " + place);
    return [parseFloat(res.data[0].lon), parseFloat(res.data[0].lat)];
  };

  const [originCoord, destCoord] = await Promise.all([
    getCoords(origin),
    getCoords(destination),
  ]);
  // console.log(origin, destination);
  const routeUrl = "https://api.openrouteservice.org/v2/directions/driving-car";
  const response = await axios.post(
    routeUrl,
    {
      coordinates: [originCoord, destCoord],
    },
    {
      headers: {
        Authorization: API_KEY,
        "Content-Type": "application/json",
      },
    }
  );

  const summary = response.data.routes[0].summary;

  const km = summary.distance / 1000; // keep it a number
  const mins = summary.duration / 60; // keep it a number

  return {
    distance: km, // in km as number
    duration: mins, // in minutes as number
  };
};

export const getAutoCompleteSuggestionsService = async (input) => {
  if (!input) {
    throw new Error("Query is mandatory");
  }

  const API_KEY = process.env.ORS_API_KEY;

  try {
    const url = `https://api.openrouteservice.org/geocode/autocomplete?text=${encodeURIComponent(
      input
    )}&boundary.country=IN`; // Optional: restrict to India

    const res = await axios.get(url, {
      headers: {
        Authorization: API_KEY,
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    });

    // Map and return place suggestions (you can customize fields as needed)
    const suggestions = res.data.features.map((feature) => ({
      label: feature.properties.label,
      coords: feature.geometry.coordinates, // [lon, lat]
    }));

    return suggestions;
  } catch (error) {
    console.error("Autocomplete error:", error.message);
    throw error;
  }
};

export const getCaptainInTheRadius = async (lng, ltd, radius) => {
  const captain = await captainModel.find({
    location: {
      $geoWithin: {
        $centerSphere: [[lng, ltd], radius / 6371], // earth radius in km
      },
    },
  });
  // console.log("Captain result:", captain);
  return captain; 
};
