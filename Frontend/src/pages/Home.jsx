import React, { useContext, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import "remixicon/fonts/remixicon.css";
import LocationSearchPanel from "../components/LocationSearchPanel";
import VehiclePanel from "../components/VehiclePanel";
import ConfirmRide from "../components/ConfirmRide";
import LookingForDriver from "../components/LookingForDriver";
import WaitingForDriver from "../components/WaitingForDriver";
import axios from "axios";
import { setRide } from "../redux/rideSlice";
import { useDispatch, useSelector } from "react-redux";
import { SocketContext } from "../../context/SocketContext";
import { useEffect } from "react";
const Home = () => {
  const [pickup, setPickup] = useState("");
  const [pickupSuggestion, setpickupSuggestions] = useState([]);
  const [destination, setDestination] = useState("");
  const [destinationSuggestion, setDestinationSuggestion] = useState([]);
  const [activeField, setactiveField] = useState(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const [vehiclePanelOpen, setvehiclePanelOpen] = useState(false);
  const [conformRidePanel, setconfirmRidePanel] = useState(false);
  const [lookingForCaptainPanel, setlookingForCaptainPanel] = useState(false);
  const [WaitingForDriverPanel, setWaitingForDriverPanel] = useState(false);
  const panelRef = useRef(null);
  const vehiclePanelOpenRef = useRef(null);
  const panelCloseRef = useRef(null);
  const confirmRidePanelRef = useRef(null);
  const lookingForCaptainRef = useRef(null);
  const WaitingForDriverRef = useRef(null);
  const [fare, setfare] = useState("");
  const [vehicleType, setvehicleType] = useState(null);
  const dispatch = useDispatch();

  const { socket } = useContext(SocketContext);
  const { user } = useSelector((store) => store.user);
  useEffect(() => {
    socket.emit("join", { userType: "user", userId: user._id });
  });
  useGSAP(
    function () {
      if (panelOpen) {
        gsap.to(panelRef.current, {
          height: "70%",
          padding: 24,
        });
        gsap.to(panelCloseRef.current, {
          opacity: 1,
        });
      } else {
        gsap.to(panelRef.current, {
          height: "0%",
          padding: 0,
        });
        gsap.to(panelCloseRef.current, {
          opacity: 0,
        });
      }
    },
    [panelOpen]
  );
  useGSAP(
    function () {
      if (vehiclePanelOpen) {
        gsap.to(vehiclePanelOpenRef.current, {
          transform: "translateY(0)",
        });
      } else {
        gsap.to(vehiclePanelOpenRef.current, {
          transform: "translateY(100%)",
        });
      }
    },
    [vehiclePanelOpen]
  );

  useGSAP(
    function () {
      if (conformRidePanel) {
        gsap.to(confirmRidePanelRef.current, {
          transform: "translateY(0)",
        });
      } else {
        gsap.to(confirmRidePanelRef.current, {
          transform: "translateY(100%)",
        });
      }
    },
    [conformRidePanel]
  );
  useGSAP(
    function () {
      if (lookingForCaptainPanel) {
        gsap.to(lookingForCaptainRef.current, {
          transform: "translateY(0)",
        });
      } else {
        gsap.to(lookingForCaptainRef.current, {
          transform: "translateY(100%)",
        });
      }
    },
    [lookingForCaptainPanel]
  );
  useGSAP(
    function () {
      if (WaitingForDriverPanel) {
        gsap.to(WaitingForDriverRef.current, {
          transform: "translateY(0)",
        });
      } else {
        gsap.to(WaitingForDriverRef.current, {
          transform: "translateY(100%)",
        });
      }
    },
    [WaitingForDriverPanel]
  );

  const pickupOnchange = async (e) => {
    setPickup(e.target.value);
    try {
      const res = await axios.get(
        "http://localhost:4000/maps/get-suggestions",
        {
          params: { input: e.target.value },
          withCredentials: true,
        }
      );
      setpickupSuggestions(res.data.suggestions);
    } catch (error) {
      console.log("Error in pickup suggestion", error.message);
    }
  };
  const destinationOnchange = async (e) => {
    setDestination(e.target.value);
    try {
      const res = await axios.get(
        "http://localhost:4000/maps/get-suggestions",
        {
          params: { input: e.target.value },
          withCredentials: true,
        }
      );
      setDestinationSuggestion(res.data.suggestions);
    } catch (error) {
      console.log("erorr in destination suggestion", error.message);
    }
  };

  const findTrip = async () => {
    if (pickup && destination) {
      setvehiclePanelOpen(true);
      setPanelOpen(false);
    }
    try {
      const res = await axios.get("http://localhost:4000/ride/get-fare", {
        params: { pickup, destination },
        withCredentials: true,
      });
      if (res.data) {
        setfare(res.data.fare);
      }
    } catch (error) {
      console.log("Error in getting fare", error.message);
    }
  };
  const createRide = async () => {
    try {
      const res = await axios.post(
        "http://localhost:4000/ride/createRide",
        {
          pickup,
          destination,
          vehicleType,
        },
        {
          withCredentials: true,
        }
      );

      if (res.data) {
        dispatch(setRide(res.data));
        return true;
      }
    } catch (error) {
      console.log("error in createRide", error.response?.data || error.message);
    }
    return false;
  };

  socket.on("ride-confirmed", (ride) => {
    console.log(ride);
    setWaitingForDriverPanel(true);
  });
  return (
    <div className="h-screen relative overflow-hidden">
      <img
        className="w-16 absolute left-5 top-5"
        src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png"
        alt=""
      />
      <div className="h-screen w-screen">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2cHgQbSLbYJUMQ1RRd2dsVxZVMpsS3m9RQw&s"
          alt=""
          className="h-full w-full object-cover"
        />
      </div>
      <div className=" flex flex-col justify-end h-screen absolute top-0 w-full">
        <div className="h-[28%] p-6 bg-white relative">
          <h5
            onClick={() => {
              setPanelOpen(false);
            }}
            ref={panelCloseRef}
            className="absolute top-6 right-6 text-2xl opacity-0"
          >
            <i className="ri-arrow-down-wide-line"></i>
          </h5>
          <h4 className="text-2xl font-semibold">Find a trip</h4>
          <form
            className="relative py-4"
            onSubmit={(e) => {
              submitHandler(e);
            }}
          >
            <div className="line absolute h-16 w-0.5 top-[50%] -translate-y-1/2 left-5 bg-gray-700 rounded-full"></div>
            <input
              onClick={() => {
                setactiveField("pickup");
                setPanelOpen(true);
              }}
              name="pickup"
              value={pickup}
              onChange={pickupOnchange}
              className="bg-[#eee] px-12 py-2 text-lg rounded-lg w-full outline-none  focus:ring-2 ring-[#000]"
              type="text"
              placeholder="Add a pick-up location"
            />
            <input
              onClick={() => {
                setPanelOpen(true);
                setactiveField("destination");
              }}
              name="destination"
              value={destination}
              onChange={destinationOnchange}
              className="bg-[#eee] px-12 py-2 text-lg rounded-lg w-full  mt-3  outline-none  focus:ring-2 ring-[#000]"
              type="text"
              placeholder="Enter your destination"
            />
          </form>
          {}
        </div>
        <div ref={panelRef} className="bg-white h-0 ">
          <button
            onClick={findTrip}
            className="texr-sm px-4 py-2 bg-black text-white rounded-lg w-full"
          >
            Find Trip
          </button>
          <LocationSearchPanel
            suggestions={
              activeField === "pickup"
                ? pickupSuggestion
                : destinationSuggestion
            }
            setPickup={setPickup}
            setDestination={setDestination}
            activeField={activeField}
          />
        </div>
      </div>
      <div
        className="fixed z-10 bottom-0 bg-white w-full px-3 py-10 translate-y-full"
        ref={vehiclePanelOpenRef}
      >
        <VehiclePanel
          setvehiclePanelOpen={setvehiclePanelOpen}
          setconfirmRidePanel={setconfirmRidePanel}
          fare={fare}
          selectVehicle={setvehicleType}
        />
      </div>
      <div
        className="fixed z-10 bottom-0 bg-white w-full px-3 py-6 translate-y-full pt-12"
        ref={confirmRidePanelRef}
      >
        <ConfirmRide
          setconfirmRidePanel={setconfirmRidePanel}
          setlookingForCaptainPanel={setlookingForCaptainPanel}
          createRide={createRide}
          pickup={pickup}
          destination={destination}
          fare={fare}
          vehicleType={vehicleType}
        />
      </div>
      <div
        ref={lookingForCaptainRef}
        className="fixed z-10 bottom-0 bg-white w-full px-3 py-6 translate-y-full pt-12"
      >
        <LookingForDriver
          setlookingForCaptainPanel={setlookingForCaptainPanel}
        />
      </div>
      <div
        ref={WaitingForDriverRef}
        className="fixed z-10 bottom-0 bg-white w-full px-3 py-6 translate-y-full pt-12"
      >
        <WaitingForDriver setWaitingForDriverPanel={setWaitingForDriverPanel} />
      </div>
    </div>
  );
};

export default Home;
