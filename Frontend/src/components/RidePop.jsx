import React from "react";

const RidePop = ({ setridePopupPanel, setConfirmRidePopupPanel, ride }) => {
  console.log(ride);
  return (
    <div>
      <h5
        onClick={() => {
          setridePopupPanel(false);
        }}
        className="text-center  absolute top-0 w-[90%] p-1"
      >
        {" "}
        <i className="ri-arrow-down-wide-line text-3xl text-gray-300"></i>
      </h5>
      <h3 className="text-2xl font-semibold mb-5">New Ride Available!</h3>

      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg mt-4">
        <div className="flex items-center justify-start gap-2">
          <img
            src="https://media.istockphoto.com/id/1284080937/photo/confident-bus-driver-in-uniform.webp?a=1&b=1&s=612x612&w=0&k=20&c=l70w3xy9TjqA0AGteFicXHuvYNmHq5RvW8fHQl6jTS8="
            alt=""
            className="h-10 w-10 rounded-full object-cover"
          />
          <h4 className="text-lg font-medium">
            {ride?.user?.fullname.firstname}{" "}
            <span>{ride?.user?.fullname.lastname}</span>
          </h4>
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
              <h3 className="font-semibold text-lg">{ride?.pickup}</h3>
              <p className="text-sm text-gray-600">{ride?.pickup}</p>
            </div>
          </div>
          <div className="flex items-center gap-5 p-3 border-b-2 border-b-gray-200">
            <h5>
              <i className="ri-square-fill text-lg"></i>
            </h5>
            <div>
              <h3 className="font-semibold text-lg">{ride?.destination}</h3>
              <p className="text-sm text-gray-600">{ride?.destination}</p>
            </div>
          </div>
          <div className="flex items-center gap-5 p-3">
            <h5>
              <i className="ri-bank-card-2-fill text-lg "></i>
            </h5>
            <div>
              <h3 className="font-semibold text-lg">&#8377;{ride?.fare}</h3>
              <p className="text-sm text-gray-600">Cash Cash</p>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between w-full mt-5">
          <button
            onClick={() => {
              setridePopupPanel(false);
            }}
            className=" bg-red-400 p-3 text-black rounded-lg font-semibold text-base px-10"
          >
            Ignore
          </button>
          <button
            onClick={() => {
              setConfirmRidePopupPanel(true);
              setridePopupPanel(false);
            }}
            className=" bg-yellow-400 p-3 text-black rounded-lg font-semibold text-base px-10"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
};

export default RidePop;
