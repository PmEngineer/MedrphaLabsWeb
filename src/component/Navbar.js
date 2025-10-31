import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaPills,
  FaFlask,
  FaSpa,
  FaHeartbeat,
  FaDumbbell,
  FaBlog,
  FaHandHoldingHeart,
  FaShoppingCart,
  FaSearch,
  FaBars,
} from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import "./nav.css";
import logo from "./assets/images/medrpha_logo.png";

function Navbar({ totalItems }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // ✅ Load user info from localStorage
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("medarphaUser"));
    if (storedUser) setUser(storedUser);
  }, []);

  // ✅ Search functionality
  const handleSearch = (e) => {
    e.preventDefault();
    const term = searchTerm.toLowerCase();

    if (term.includes("medicine")) navigate("/Medicine");
    else if (term.includes("lab")) navigate("/lab");
    else if (term.includes("beauty")) navigate("/Beauty");
    else if (term.includes("wellness")) navigate("/Wellness");
    else if (term.includes("category")) navigate("/AllCategories");
    else alert("No matching page found.");

    setSearchTerm("");
  };

  // ✅ Logout
  const handleLogout = () => {
    localStorage.removeItem("medarphaUser");
    setUser(null);
    navigate("/SignIn");
  };

  return (
    <>
      {/* 🔹 Top Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white fixed-top shadow-sm top-navbar">
        <div className="container-fluid d-flex justify-content-between align-items-center">
          {/* Logo */}
          <Link className="navbar-brand d-flex align-items-center" to="/">
            <img src={logo} alt="Logo" height="35" className="me-2" />
          </Link>

          {/* Search (Hidden on small screens) */}
          <form
            className="d-none d-lg-flex justify-content-center my-2 my-lg-0 w-50"
            onSubmit={handleSearch}
          >
            <div className="input-group">
              <input
                type="text"
                className="form-control"
                placeholder="Search for labs, beauty, wellness..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button className="btn btn-danger" type="submit">
                <FaSearch />
              </button>
            </div>
          </form>

          {/* Cart + Profile / Sign In */}
          <div className="d-flex align-items-center">
            {/* 🛒 Cart */}
            <div
              className="position-relative me-3"
              style={{ cursor: "pointer" }}
              onClick={() => navigate("/cart")}
            >
              <FaShoppingCart size={22} />
              {totalItems > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  {totalItems}
                </span>
              )}
            </div>

            {/* 👤 Profile / Sign In */}
            {user ? (
              <div className="dropdown">
                <button
                  className="btn btn-outline-success fw-semibold rounded-pill px-3 py-2 dropdown-toggle"
                  type="button"
                  id="dropdownMenuButton"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <i className="bi bi-person-circle me-2"></i>
                  {user.identifier.length > 10
                    ? user.identifier.slice(0, 10) + "..."
                    : user.identifier}
                </button>

                <ul
                  className="dropdown-menu dropdown-menu-end shadow-sm"
                  aria-labelledby="dropdownMenuButton"
                >
                  <li>
                    <button
                      className="dropdown-item"
                      onClick={() => navigate("/Profile")}
                    >
                      My Profile
                    </button>
                  </li>
                  <li>
                    <button
                      className="dropdown-item text-danger"
                      onClick={handleLogout}
                    >
                      Logout
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <button
                onClick={() => navigate("/SignIn")}
                className="btn rounded-3 fw-bold px-3 py-2 signin-btn"
              >
                Sign In
              </button>
            )}

            {/* ☰ Hamburger for Mobile */}
            <button
              className="btn d-lg-none ms-3"
              onClick={() => setIsCollapsed(!isCollapsed)}
            >
              <FaBars size={20} />
            </button>
          </div>
        </div>

        {/* 🔹 Mobile Search */}
        <div className="container-fluid d-lg-none mt-2 px-3">
          <form onSubmit={handleSearch}>
            <div className="input-group">
              <input
                type="text"
                className="form-control"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button className="btn btn-danger" type="submit">
                <FaSearch />
              </button>
            </div>
          </form>
        </div>
      </nav>

      {/* 🔹 Bottom Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm bottom-navbar">
        <div className="container-fluid justify-content-center">
          <div
            className={`collapse navbar-collapse justify-content-center ${
              isCollapsed ? "show" : ""
            }`}
            id="bottomNavbar"
          >
            <ul className="navbar-nav d-flex flex-lg-row flex-column align-items-center text-center gap-lg-4 gap-2 my-2 my-lg-0">
              <li className="nav-item">
                <Link to="/Medicine" className="nav-link fw-semibold">
                  <FaPills className="me-1" /> Medicine
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/lab" className="nav-link fw-semibold">
                  <FaFlask className="me-1" /> Lab Tests
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/Beauty" className="nav-link fw-semibold">
                  <FaSpa className="me-1" /> Beauty
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/Wellness" className="nav-link fw-semibold">
                  <FaHeartbeat className="me-1" /> Wellness
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/Fitness" className="nav-link fw-semibold">
                  <FaDumbbell className="me-1" /> Fitness
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/Blogs" className="nav-link fw-semibold">
                  <FaBlog className="me-1" /> Blogs
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/Selfcare" className="nav-link fw-semibold">
                  <FaHandHoldingHeart className="me-1" /> Selfcare
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
