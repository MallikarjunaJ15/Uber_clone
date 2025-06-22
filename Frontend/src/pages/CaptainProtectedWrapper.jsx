import React from "react";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const CaptainProtectedWrapper = ({ children }) => {
  const { captain } = useSelector((store) => store.captain);
  const navigate = useNavigate();
  useEffect(() => {
    if (!captain) {
      navigate("/captainLogin");
    }
  }, []);

  return <div>{children}</div>;
};

export default CaptainProtectedWrapper;
