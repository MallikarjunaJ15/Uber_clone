import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home";
import UserLogin from "./pages/UserLogin";
import UserSignUp from "./pages/UserSignUp";
import CaptainLogin from "./pages/CaptainLogin";
import CaptainSignUp from "./pages/CaptainSignUp";
import Start from "./pages/Start";
import UserProtectedWrapper from "./pages/UserProtectedWrapper";
import UserLogout from "./pages/UserLogout";
import CaptainHome from "./pages/CaptainHome";
import CaptainProtectedWrapper from "./pages/CaptainProtectedWrapper";
import Riding from "./components/Riding";
import CaptainRiding from "./pages/CaptainRiding";
import "remixicon/fonts/remixicon.css";
const routes = createBrowserRouter([
  {
    path: "/",
    element: <Start />,
  },
  {
    path: "/login",
    element: <UserLogin />,
  },
  {
    path: "/signup",
    element: <UserSignUp />,
  },
  {
    path: "/user/logout",
    element: <UserLogout />,
  },
  {
    path: "/captainLogin",
    element: <CaptainLogin />,
  },
  {
    path: "/captainSignUp",
    element: <CaptainSignUp />,
  },
  // {
  //   path: "/captain/logout",
  //   element: <CaptainLogout />,
  // },
  {
    path: "/captain_home",
    element: (
      <CaptainProtectedWrapper>
        <CaptainHome />
      </CaptainProtectedWrapper>
    ),
  },
  {
    path: "/home",
    element: (
      <UserProtectedWrapper>
        <Home />
      </UserProtectedWrapper>
    ),
  },
  {
    path: "/riding",
    element: <Riding />,
  },
  {
    path: "/captain-riding",
    element: <CaptainRiding />,
  },
]);
const App = () => {
  return <RouterProvider router={routes} />;
};

export default App;
