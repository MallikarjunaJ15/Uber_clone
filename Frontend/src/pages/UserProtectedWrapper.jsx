import React from "react";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
const UserProtectedWrapper = ({ children }) => {
  const { user } = useSelector((store) => store.user);
  const navigate = useNavigate();
  useEffect(() => {
    if (!user.email) {
      navigate("/login");
    }
  }, []);

  return <div>{children}</div>;
};

export default UserProtectedWrapper;
