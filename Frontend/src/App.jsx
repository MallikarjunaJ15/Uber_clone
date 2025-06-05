import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home";
import UserLogin from "./pages/UserLogin";
import UserSignUp from "./pages/UserSignUp";
import CaptainLogin from "./pages/CaptainLogin";
import CaptainSignUp from "./pages/CaptainSignUp";
const routes = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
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
    path: "/captainLogin",
    element: <CaptainLogin />,
  },
  {
    path: "/captainSignUp",
    element: <CaptainSignUp />,
  },
]);
const App = () => {
  return <RouterProvider router={routes} />;
};

export default App;
