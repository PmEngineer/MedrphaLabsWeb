import React, { useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./component/Navbar";
import CarePlanPage from "./component/CarePlanPage";
import AllCategories from "./component/AllCategories";
import MedicinePage from "./component/Medicine";
import HomePage from "./component/HomePage";
import Beauty from "./component/Beauty";
import Profile from "./component/Profile";
import Wellness from "./component/Wellness";
import SignIn from "./component/SignIn";
import Signup from "./component/Signup";
import Crud from "./component/Crud";
import Footer from "./component/Footer";
import LabTest from "./component/LabTest/Page.js";
import LabList from "./component/LabTest/LabList.js";
import LabDetails from "./component/LabTest/Labdetail.js";
import LocationPopup from "./component/LocationPopup.js";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {
  const location = useLocation();

  const [cartQty, setCartQty] = useState(Array(6).fill(0));
  const totalItems = cartQty.reduce((acc, qty) => acc + qty, 0);

  // ✅ Pages where HomePage (default sections) should be hidden
  const hideDefaultComponents = [
    "/AllCategories",
    "/Medicine",
    "/lab",
    "/Beauty",
    "/Wellness",
    "/SignIn",
    "/Signup",
    "/Crud",
    "/Profile" // ✅ Added Profile page here to prevent HomePage from showing behind it
  ].some((path) => location.pathname.startsWith(path));

  // ✅ Pages where Footer should be hidden
  const hideFooter = ["/SignIn", "/Signup", "/Crud"].some((path) =>
    location.pathname.startsWith(path)
  );

  return (
    <>
      <div>
        <LocationPopup />  {/* 👈 ye line add karo */}
      </div>
      {/* 🔹 Navbar always visible */}
      <Navbar totalItems={totalItems} />

      {/* 🔹 Page Content (with padding to avoid overlap with fixed navbar) */}
      <div className="pt-24">
        {/* ✅ Show HomePage only on main/home route */}
        {!hideDefaultComponents && <HomePage page={location.pathname} />}

        {/* ✅ Dynamic Routes */}
        <Routes>
          <Route
            path="/AllCategories"
            element={<AllCategories cartQty={cartQty} setCartQty={setCartQty} />}
          />
          <Route path="/lab" element={<LabList />} />
          <Route path="/lab/:id" element={<LabDetails />} />
          <Route path="/lab" element={<LabTest />} />
          <Route path="/care-plan" element={<CarePlanPage />} />
          <Route path="/Medicine" element={<MedicinePage />} />
          <Route path="/Beauty" element={<Beauty />} />
          <Route path="/Wellness" element={<Wellness />} />
          <Route path="/SignIn" element={<SignIn />} />
          <Route path="/Signup" element={<Signup />} />
          <Route path="/Profile" element={<Profile />} /> {/* ✅ Profile Page */}
          <Route path="/Crud" element={<Crud />} />
          <Route path="/HomePage" element={<HomePage />} />
          {/* Default route */}
          <Route path="/" element={<HomePage />} />
        </Routes>
      </div>

      {/* 🔹 Footer (hidden on some routes) */}
      {!hideFooter && <Footer />}

      {/* 🔹 Toast Notifications */}
      <ToastContainer position="top-right" autoClose={3000} theme="colored" />
    </>
  );
}
