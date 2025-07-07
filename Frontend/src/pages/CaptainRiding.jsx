import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import FinishRide from "../components/FinishRide";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
const CaptainRiding = () => {
  const [finishRidePanel, setFinishRidePanel] = useState(false);
  const finishRidePanelRef = useRef(null);

  useGSAP(
    function () {
      if (finishRidePanel) {
        gsap.to(finishRidePanelRef.current, {
          transform: "translateY(0)",
        });
      } else {
        gsap.to(finishRidePanelRef.current, {
          transform: "translateY(100%)",
        });
      }
    },
    [finishRidePanel]
  );
  return (
    <div className="h-screen w-screen">
      <div className="h-4/5">
        <div className="fixed flex items-center justify-between w-full p-6 top-0">
          <img
            className="w-16 "
            src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png"
            alt=""
          />
          <Link
            to={"/captain_home"}
            className="h-10 w-10 rounded-full bg-white flex items-center justify-center"
          >
            <i className="text-lg font-medium ri-logout-box-r-line"></i>
          </Link>
        </div>
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYfnFvxM-f1f9fAzSK5u5AxPERV80bzOyWIsKNrXVW8uMjdDSnXwZ4E8-BMPeyNU3dFFc&usqp=CAU"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
      <div
        onClick={() => {
          setFinishRidePanel(true);
        }}
        className="h-1/5 p-6 bg-yellow-400 flex items-center justify-between relative"
      >
        <h5 className="text-center  absolute top-0 w-[90%] p-1">
          {" "}
          <i className="ri-arrow-up-wide-line text-3xl text-black"></i>
        </h5>
        <h4 className="text-xl font-semibold">4KM away</h4>
        <button className=" bg-green-400 p-3 text-black rounded-lg font-semibold px-10">
          Complete Ride
        </button>
      </div>
      <div
        ref={finishRidePanelRef}
        className="fixed w-full z-[500] bottom-0 translate-y-full bg-white px-3 py-10 pt-12"
      >
        <FinishRide setFinishRidePanel={setFinishRidePanel} />
      </div>
    </div>
  );
};

export default CaptainRiding;
