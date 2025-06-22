import axios from "axios";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setUser } from "../redux/userSlice";
const UserLogout = () => {
  const { user } = useSelector((store) => store.user);
  const dispatch = useDispatch();
  
  const handleLagout = async () => {
    try {
      const res = await axios.get("http://localhost:4000/users/logout");
      dispatch(setUser(null));
    } catch (error) {
      console.log("error in logout user ", error.message);
    }
  };
  return <div></div>;
};

export default UserLogout;
