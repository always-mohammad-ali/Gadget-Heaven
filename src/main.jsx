import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import {  RouterProvider } from "react-router-dom";
import Navbar from "./Components/Navbar/Navbar";


import Home from "./Components/Home/Home";
import Statistics from "./Components/Statistics/Statistics";
import Dashboard from "./Components/Dashboard/Dashboard";
import AllProducts from "./Components/AllProducts/AllProducts";
import HomeLayout from "./Layouts/HomeLayout";
import router from "./Routes/Router";


createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
