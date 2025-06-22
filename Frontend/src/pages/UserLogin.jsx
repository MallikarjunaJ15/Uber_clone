import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { setUser } from "../redux/userSlice";
import { useDispatch } from "react-redux";
const UserLogin = () => {
  const [input, setInput] = useState({
    email: "",
    password: "",
  });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const inputHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };
  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:4000/users/login", input, {
        withCredentials: true,
      });

      if (res.data) {
        setInput({
          email: "",
          password: "",
        });
        dispatch(setUser(res.data.user));
        navigate("/home");
      }
    } catch (error) {
      console.log("Error in logging in", error.message);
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
          <h3 className="text-lg mb-2 font-medium">What's your email?</h3>
          <input
            type="email"
            required
            name="email"
            value={input.email}
            onChange={inputHandler}
            placeholder="uberuser@gmail.com"
            className="bg-[#eeeeee] outline-none mb-7 py-2 px-4 w-full rounded-lg text-lg placeholder:text-base"
          />
          <h3 className="text-lg mb-2 font-medium">Enter Password</h3>
          <input
            type="password"
            required
            placeholder="Password"
            name="password"
            value={input.password}
            onChange={inputHandler}
            className="bg-[#eeeeee] outline-none mb-7 py-2 px-4 w-full rounded-lg text-lg placeholder:text-base"
          />
          <button className="bg-[#111] text-white font-semibold outline-none mb-2 py-2 px-4 w-full rounded-lg text-lg placeholder:text-base">
            Login
          </button>

          <p className="text-center">
            New here?
            <Link to={"/signup"} className="text-blue-600 ">
              Create new Accout
            </Link>
          </p>
        </form>
      </div>
      <div>
        <Link
          to={"/captainLogin"}
          className="bg-[#fdc924] flex items-center justify-center text-black font-semibold outline-none py-2 px-4 w-full rounded-lg text-lg placeholder:text-base mb-5"
        >
          Sign in as Captain
        </Link>
      </div>
    </div>
  );
};

export default UserLogin;
