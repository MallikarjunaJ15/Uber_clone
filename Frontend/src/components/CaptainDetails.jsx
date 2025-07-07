import React from "react";
import { useSelector } from "react-redux";

const CaptainDetails = () => {
  const captain = useSelector((store) => store.captain);
  // console.log("The captain", captain);
  return (
    <div>
      <div className="flex items-center justify-between">
        <div className="flex items-center justify-start gap-2">
          <img
            src="https://media.istockphoto.com/id/1284080937/photo/confident-bus-driver-in-uniform.webp?a=1&b=1&s=612x612&w=0&k=20&c=l70w3xy9TjqA0AGteFicXHuvYNmHq5RvW8fHQl6jTS8="
            alt=""
            className="h-10 w-10 rounded-full object-cover"
          />

          <h4 className="text-lg font-medium uppercase">
            {captain?.captain?.fullname.firstname}
            {""} <span>{captain?.captain?.fullname.lastname}</span>
          </h4>
        </div>
        <div className="flex items-center flex-col">
          <h4 className="text-xl font-semibold">&#8377;1988</h4>
          <p className="text-sm text-gray-600">Earned</p>
        </div>
      </div>
      <div className=" flex justify-center gap-5 items-start p-3 bg-gray-100 rounded-xl mt-8">
        <div className="text-center">
          <i className="text-3xl mb-2 font-thin  ri-timer-2-line"></i>
          <h5 className="text-lg font-medium">11</h5>
          <p className="text-sm text-gray-600">Hours Online</p>
        </div>
        <div className="text-center">
          <i className="text-3xl mb-2 font-thin ri-speed-up-line"></i>
          <h5 className="text-lg font-medium">320KM</h5>
          <p className="text-sm text-gray-600">Dist</p>
        </div>
        <div className="text-center">
          <i className="text-3xl mb-2 font-thin ri-booklet-line"></i>
          <h5 className="text-lg font-medium">Completed</h5>
          <p className="text-sm text-gray-600">Notes</p>
        </div>
      </div>
    </div>
  );
};

export default CaptainDetails;
