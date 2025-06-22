import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { setUser } from "../redux/userSlice";
import { useDispatch } from "react-redux";
import axios from "axios";
const UserSignUp = () => {
  const navigate = useNavigate();

  const [input, setInput] = useState({
    email: "",
    password: "",
    firstname: "",
    lastname: "",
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
    };
    try {
      const res = await axios.post(
        "http://localhost:4000/users/register",
        finalInput,
        { withCredentials: true }
      );

      if (res.data) {
        setInput({
          email: "",
          password: "",
          firstname: "",
          lastname: "",
        });
        navigate("/home");
      }
    } catch (error) {
      console.log("error in registering user", error.message);
    }
  };
  return (
    <div className="p-7 flex flex-col gap-4 justify-between h-screen">
      <div>
        <img
          className="w-16 mb-10"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYQy-OIkA6In0fTvVwZADPmFFibjmszu2A0g&s"
          alt=""
        />
        <form action="" onSubmit={submitHandler}>
          <h3 className="text-lg mb-2 font-medium">What's your name?</h3>
          <div className="flex gap-4 mb-5">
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
          <h3 className="text-lg mb-2 font-medium">What's your email?</h3>
          <input
            type="email"
            required
            name="email"
            value={input.email}
            onChange={inputHandler}
            placeholder="uberuser@gmail.com"
            className="bg-[#eeeeee] outline-none mb-6 py-2 px-4 w-full rounded-lg text-lg placeholder:text-base"
          />
          <h3 className="text-lg mb-2 font-medium">Enter Password</h3>
          <input
            type="password"
            required
            placeholder="Password"
            name="password"
            value={input.password}
            onChange={inputHandler}
            className="bg-[#eeeeee] outline-none mb-6 py-2 px-4 w-full rounded-lg text-lg placeholder:text-base"
          />
          <button className="bg-[#111] text-white font-semibold outline-none mb-2 py-2 px-4 w-full rounded-lg text-lg placeholder:text-lg">
            Create account
          </button>

          <p className="text-center">
            Already have an acocunt?
            <Link to={"/login"} className="text-blue-600 ">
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
        This site is protected by reCAPTCHA and the Google Privacy Policy and
        Terms of Servvice apply.
      </p>
    </div>
  );
};

export default UserSignUp;
