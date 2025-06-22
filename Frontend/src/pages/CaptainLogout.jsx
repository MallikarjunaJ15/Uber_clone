import React from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { setCaptain } from "../redux/captainSlice";
const CaptainLogout = () => {
  const { captain } = useSelector((store) => store.caotain);
  const dispatch = useDispatch();
  const logoutHandler = async () => {
    try {
      const res = await axios.get(
        "http://localhost:4000/captains/logoutCaptain"
      );
      dispatch(setCaptain(null));
    } catch (error) {
      console.log("error in logout captain",error.message)
    }
  };
  return <div>CaptainLogout</div>;
};

export default CaptainLogout;
