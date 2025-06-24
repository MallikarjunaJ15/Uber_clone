import React, { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import "remixicon/fonts/remixicon.css";
import LocationSearchPanel from "../components/LocationSearchPanel";
import VehiclePanel from "../components/VehiclePanel";
import ConfirmRide from "../components/ConfirmRide";
import LookingForDriver from "../components/LookingForDriver";
import WaitingForDriver from "../components/WaitingForDriver";
const Home = () => {
  const [input, setInput] = useState({
    pickup: "",
    destination: "",
  });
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
  useGSAP(
    function () {
      if (panelOpen) {
        gsap.to(panelRef.current, {
          height: "70%",
          padding: 24,
          // opacity: 1,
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
  const inputonchangeHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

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
        <div className="h-[30%] p-6 bg-white relative">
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
            className="relative py-3"
            onSubmit={(e) => {
              submitHandler(e);
            }}
          >
            <div className="line absolute h-16 w-0.5 top-[50%] -translate-y-1/2 left-5 bg-gray-700 rounded-full"></div>
            <input
              onClick={() => {
                setPanelOpen(true);
              }}
              name="pickup"
              value={input.pickup}
              className="bg-[#eee] px-12 py-2 text-lg rounded-lg w-full outline-none  focus:ring-2 ring-[#000]"
              type="text"
              placeholder="Add a pick-up location"
              onChange={inputonchangeHandler}
            />
            <input
              onClick={() => {
                setPanelOpen(true);
              }}
              name="destination"
              value={input.destination}
              className="bg-[#eee] px-12 py-2 text-lg rounded-lg w-full  mt-3  outline-none  focus:ring-2 ring-[#000]"
              type="text"
              placeholder="Enter your destination"
              onChange={inputonchangeHandler}
            />
          </form>
        </div>
        <div ref={panelRef} className="bg-white h-0 ">
          <LocationSearchPanel
            setPanelOpen={setPanelOpen}
            setvehiclePanelOpen={setvehiclePanelOpen}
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
        />
      </div>
      <div
        className="fixed z-10 bottom-0 bg-white w-full px-3 py-6 translate-y-full pt-12"
        ref={confirmRidePanelRef}
      >
        <ConfirmRide
          setconfirmRidePanel={setconfirmRidePanel}
          setlookingForCaptainPanel={setlookingForCaptainPanel}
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
