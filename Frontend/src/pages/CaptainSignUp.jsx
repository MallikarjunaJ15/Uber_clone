import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
const CaptainSignUp = () => {
  const navigate = useNavigate();
  const [input, setInput] = useState({
    email: "",
    password: "",
    firstname: "",
    lastname: "",
    color: "",
    plate: "",
    capacity: "",
    vehicleType: "",
  });
  const inputHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };
  const submitHandler = async (e) => {
    e.preventDefault();
    const finalInput = {
      fullname: {
        firstname: input.firstname,
        lastname: input.lastname,
      },
      email: input.email,
      password: input.password,
      vehicle: {
        color: input.color,
        plate: input.plate,
        capacity: parseInt(input.capacity),
        vehicleType: input.vehicleType,
      },
    };
    // console.log(finalInput);
    try {
      const res = await axios.post(
        "http://localhost:4000/captains/captainsRegister",
        finalInput,
        { withCredentials: true }
      );
      // console.log(res);
      if (res.data.captain) {
        navigate("/captain_home");
      }
      setInput({
        email: "",
        password: "",
        firstname: "",
        lastname: "",
        color: "",
        plate: "",
        capacity: "",
        vehicleType: "",
      });
    } catch (error) {
      console.log("Error in registering captain", error.message);
    }
  };
  return (
    <div className="p-5 flex flex-col gap-4 justify-between h-screen">
      <div>
        <img
          className="w-16 mb-2"
          src="https://www.svgrepo.com/show/505031/uber-driver.svg"
          alt=""
        />
        <form action="" onSubmit={submitHandler}>
          <h3 className="text-lg mb-2 font-medium">
            What's our Captain's name?
          </h3>
          <div className="flex gap-4 mb-3">
            <input
              type="text"
              placeholder="Firstname"
              required
              name="firstname"
              value={input.firstname}
              onChange={inputHandler}
              className="bg-[#eeeeee] w-1/2 outline-none  py-2 px-4 rounded-lg text-lg placeholder:text-base"
            />

            <input
              type="text"
              placeholder="Lastname"
              name="lastname"
              value={input.lastname}
              onChange={inputHandler}
              className="bg-[#eeeeee] w-1/2 outline-none py-2 px-4  rounded-lg text-lg placeholder:text-base"
            />
          </div>
          <h3 className="text-lg mb-2 font-medium">
            What's our Captain's email?
          </h3>
          <input
            type="email"
            required
            name="email"
            value={input.email}
            onChange={inputHandler}
            placeholder="uberuser@gmail.com"
            className="bg-[#eeeeee] outline-none mb-4 py-2 px-4 w-full rounded-lg text-lg placeholder:text-base"
          />
          <h3 className="text-lg mb-2 font-medium">Enter Password</h3>
          <input
            type="password"
            required
            placeholder="Password"
            name="password"
            value={input.password}
            onChange={inputHandler}
            className="bg-[#eeeeee] outline-none mb-4 py-2 px-4 w-full rounded-lg text-lg placeholder:text-base"
          />
          <h3 className="text-lg mb-2 font-medium">Captain Vehicle details?</h3>
          <div className="flex gap-4 mb-3">
            <input
              type="text"
              placeholder="color"
              required
              name="color"
              value={input.color}
              onChange={inputHandler}
              className="bg-[#eeeeee] w-1/2 outline-none  py-2 px-4 rounded-lg text-lg placeholder:text-base"
            />

            <input
              type="text"
              placeholder="IND XX XX XXXX"
              name="plate"
              value={input.plate}
              onChange={inputHandler}
              className="bg-[#eeeeee] w-1/2 outline-none py-2 px-4  rounded-lg text-lg placeholder:text-base"
            />
          </div>
          <div className="flex gap-4 mb-3">
            <input
              type="text"
              placeholder="capacity"
              required
              name="capacity"
              value={input.capacity}
              onChange={inputHandler}
              className="bg-[#eeeeee] w-1/2 outline-none  py-2 px-4 rounded-lg text-lg placeholder:text-base"
            />

            <input
              type="text"
              placeholder="Bike,Car,Auto"
              name="vehicleType"
              value={input.vehicleType}
              onChange={inputHandler}
              className="bg-[#eeeeee] w-1/2 outline-none py-2 px-4  rounded-lg text-lg placeholder:text-base"
            />
          </div>

          <button className="bg-[#111] text-white font-semibold outline-none mb-2 py-2 px-4 w-full rounded-lg text-lg placeholder:text-lg">
            SignUp
          </button>

          <p className="text-center">
            Captain Already have an acocunt?
            <Link to={"/captainLogin"} className="text-blue-600 ">
              Login here
            </Link>
          </p>
        </form>
      </div>
      {/* <div>
        <Link
          to={"/captainLogin"}
          className="bg-[#fdc924] flex items-center justify-center text-black font-semibold outline-none py-2 px-4 w-full rounded-lg text-lg placeholder:text-lg mb-5"
        >
          Sign in as Captain
        </Link>
      </div> */}
      <p className="text-xs leading-tight">
        This site is protected by reCAPTCHA and the{" "}
        <span className="underline">Google Privacy Policy </span>and Terms of
        Servvice apply.
      </p>
    </div>
  );
};

export default CaptainSignUp;
