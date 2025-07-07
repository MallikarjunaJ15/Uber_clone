import React, { useContext, useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setCaptain } from "../redux/captainSlice";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useGSAP } from "@gsap/react";
import CaptainDetails from "../components/CaptainDetails";
import RidePop from "../components/RidePop";
import gsap from "gsap";
import ConfirmRidePop from "../components/ConfirmRidePop";
import { SocketContext } from "../../context/SocketContext";
const CaptainHome = () => {
  const [ridePopupPanel, setridePopupPanel] = useState(false);
  const [confirmRidePopPanel, setConfirmRidePopupPanel] = useState(false);
  const ridePopupref = useRef(null);
  const dispatch = useDispatch();
  const confirmRidePanelRef = useRef(null);
  const navigate = useNavigate();
  const captain = useSelector((store) => store.captain);
  const [ride, setRide] = useState(null);
  const { socket } = useContext(SocketContext);
  useEffect(() => {
    // console.log("Socket connected?", socket?.connected);
    socket.emit("join", { userType: "captain", userId: captain.captain._id });

    const updateLocation = () => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position) => {
          socket.emit("update-location-captain", {
            userId: captain.captain._id,
            location: {
              ltd: position.coords.latitude,
              lng: position.coords.longitude,
            },
          });
          // console.log({
          //   userId: captain.captain._id,
          //   location: {
          //     ltd: position.coords.latitude,
          //     lng: position.coords.longitude,
          //   },
          // });
        });
      }
    };
    const locationInterval = setInterval(updateLocation, 10000);
    updateLocation();
  }, []);

  socket.on("new-ride", (data) => {
    // console.log(data);
    if (data) {
      setRide(data);
    }
    setridePopupPanel(true);
  });
  useGSAP(() => {
    if (ridePopupPanel) {
      gsap.to(ridePopupref.current, {
        transform: "translateY(0)",
      });
    } else {
      gsap.to(ridePopupref.current, {
        transform: "translateY(100%)",
      });
    }
  }, [ridePopupPanel]);

  useGSAP(() => {
    if (confirmRidePopPanel) {
      gsap.to(confirmRidePanelRef.current, {
        transform: "translateY(0)",
      });
    } else {
      gsap.to(confirmRidePanelRef.current, {
        transform: "translateY(100%)",
      });
    }
  }, [confirmRidePopPanel]);

  const logoutHandler = async () => {
    try {
      const res = await axios.get(
        "http://localhost:4000/captains/logoutCaptain",
        {
          // headers: {
          //   Authorization: `bearer ${token}`,
          // },
          withCredentials: true,
        }
      );
      dispatch(setCaptain(null));
      navigate("/captainLogin");
    } catch (error) {
      console.log("error in logout captain", error.message);
    }
  };
   const confirmRide =async ()=>{
      
   }
  return (
    <div className="h-screen w-screen">
      <div className="h-3/5">
        <div className="fixed flex items-center justify-between w-full p-6 top-0">
          <img
            className="w-16 "
            src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png"
            alt=""
          />
          <button
            onClick={logoutHandler}
            className="h-10 w-10 rounded-full bg-white flex items-center justify-center"
          >
            <i className="text-lg font-medium ri-logout-box-r-line"></i>
          </button>
        </div>
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYfnFvxM-f1f9fAzSK5u5AxPERV80bzOyWIsKNrXVW8uMjdDSnXwZ4E8-BMPeyNU3dFFc&usqp=CAU"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
      <div className="h-2/5 p-6">
        <CaptainDetails />
      </div>
      <div
        ref={ridePopupref}
        className="fixed z-10 bottom-0 bg-white w-full px-3 py-10  pt-12  "
      >
        <RidePop
          ride={ride}
          setridePopupPanel={setridePopupPanel}
          setConfirmRidePopupPanel={setConfirmRidePopupPanel}
        />
      </div>
      <div
        ref={confirmRidePanelRef}
        className="fixed z-10 bottom-0 bg-white w-full px-3 py-10  pt-12 translate-y-full h-screen"
      >
        <ConfirmRidePop
          setConfirmRidePopupPanel={setConfirmRidePopupPanel}
          setridePopupPanel={setridePopupPanel}
        />
      </div>
    </div>
  );
};

export default CaptainHome;
