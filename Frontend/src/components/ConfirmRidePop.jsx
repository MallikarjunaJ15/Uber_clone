import React, { useState } from "react";
import { Link } from "react-router-dom";

const ConfirmRidePop = ({ setConfirmRidePopupPanel, setridePopupPanel }) => {
  const [otp, setOtp] = useState("");
  const submitHandler = (e) => {
    e.peventDefault();
    console.log("otp", otp);
  };
  return (
    <div>
      <h5
        onClick={() => {
          setConfirmRidePopupPanel(false);
        }}
        className="text-center  absolute top-0 w-[90%] p-1"
      >
        {" "}
        <i className="ri-arrow-down-wide-line text-3xl text-gray-300"></i>
      </h5>
      <h3 className="text-2xl font-semibold mb-5">
        Confirm this Ride to Start
      </h3>

      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg mt-4">
        <div className="flex items-center justify-start gap-2">
          <img
            src="https://media.istockphoto.com/id/1284080937/photo/confident-bus-driver-in-uniform.webp?a=1&b=1&s=612x612&w=0&k=20&c=l70w3xy9TjqA0AGteFicXHuvYNmHq5RvW8fHQl6jTS8="
            alt=""
            className="h-10 w-10 rounded-full object-cover"
          />
          <h4 className="text-lg font-medium">Mallikarjuna J</h4>
        </div>
        <h4 className="text-xl font-semibold">2.2KM</h4>
      </div>

      <div className="flex flex-col items-center justify-between gap-2">
        <div className="w-full mt-5">
          <div className="flex items-center gap-5 p-3 border-b-2 border-b-gray-200">
            <h5>
              <i className="ri-map-pin-2-fill text-lg"></i>
            </h5>
            <div>
              <h3 className="font-semibold text-lg">562/11-A</h3>
              <p className="text-sm text-gray-600">
                Kaikondrahalli,Bengaluru,Karnataka
              </p>
            </div>
          </div>
          <div className="flex items-center gap-5 p-3 border-b-2 border-b-gray-200">
            <h5>
              <i className="ri-square-fill text-lg"></i>
            </h5>
            <div>
              <h3 className="font-semibold text-lg">Third Wave Coffee</h3>
              <p className="text-sm text-gray-600">
                17th Cross Rd,PWD Quarters,1st Sector HSR
                Layout,Bengaluru,Karntaka
              </p>
            </div>
          </div>
          <div className="flex items-center gap-5 p-3">
            <h5>
              <i className="ri-bank-card-2-fill text-lg "></i>
            </h5>
            <div>
              <h3 className="font-semibold text-lg">&#8377;193.20</h3>
              <p className="text-sm text-gray-600">Cash Cash</p>
            </div>
          </div>
        </div>

        <div className="w-full mt-2">
          <form
            action=""
            className="flex flex-col gap-1"
            onSubmit={submitHandler}
          >
            {" "}
            <input
              name="otp"
              className="bg-[#eee] px-6 py-4 text-lg rounded-lg w-full font-mono  mt-3  outline-none  focus:ring-2 ring-[#d3e3ffee]"
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => {
                setOtp(e.target.value);
              }}
            />
            <Link
              to={"/captain-riding"}
              className="w-full bg-green-400 p-3 text-black rounded-lg font-semibold text-lg mt-3 text-center"
            >
              Confirm Ride
            </Link>
            <button
              onClick={() => {
                setConfirmRidePopupPanel(false);
                setridePopupPanel(false);
              }}
              className="w-full bg-red-400 p-3 text-black rounded-lg font-semibold text-lg mt-2"
            >
              Cancel Ride
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ConfirmRidePop;
