import React, { useState, useContext } from "react";
import { assets } from "../assets/assets.js";
import { Link } from "react-router-dom";
import { AppContext } from "../context/AppContext.jsx";
import toast from "react-hot-toast";

const Navbar = () => {
  const { navigate, user, setUser } = useContext(AppContext);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Hotels", path: "/hotels" },
    { name: "Rooms", path: "/rooms" },
    { name: "About", path: "/about" },
  ];

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const logout = () => {
    setUser(null);
    toast.success("Logged out successfully");
    navigate("/");
  };

  return (
    <nav className="fixed top-0 left-0 bg-[#FF6347] w-full flex items-center justify-between px-4 md:px-16 lg:px-24 xl:px-32 transition-all duration-500 z-50 py-4 md:py-6 text-white">
      {/* Logo */}
      <Link
        to="/"
        //This Link tag is used when clicking on the logo, it will navigate to the home page without reloading the page.
        className="flex items-center gap-2"
      >
        <img src={assets.logo} alt="Logo" className="h-9" />
      </Link>

      {/* Desktop Nav */}
      <div className="hidden md:flex items-center gap-4 lg:gap-8">
        {navLinks.map((link, i) => (
          <Link
            key={i}
            to={link.path}
            className="group flex flex-col gap-0.5 text-white"
          >
            {link.name}
            <div className="bg-white h-0.5 w-0 group-hover:w-full transition-all duration-300" />
          </Link>
        ))}

        <button className="border px-4 py-1 text-sm font-light rounded-full cursor-pointer text-white transition-all">
          Owner
        </button>
      </div>

      {/* Desktop Right */}
      <div className="hidden md:flex items-center gap-4">
        {user ? (
          <div className="relative group">
            <img
              src={
                assets.profile_icon ||
                assets.user_icon ||
                assets.profile ||
                assets.avatar
              }
              alt="Profile"
              className="w-10 h-10 rounded-full object-cover cursor-pointer border-2 border-white"
            />
            <div className="hidden group-hover:block absolute right-0 top-10 pt-2 w-40 z-50">
              <ul className="bg-white text-gray-800 rounded-lg shadow-lg py-2 text-sm border border-gray-100">
                <li
                  onClick={() => navigate("/my-bookings")}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                >
                  My Bookings
                </li>
                <li
                  onClick={logout}
                  className="px-4 py-2 hover:bg-gray-100 text-red-600 cursor-pointer"
                >
                  Logout
                </li>
              </ul>
            </div>
          </div>
        ) : (
          <button
            onClick={() => navigate("/login")}
            className="px-8 py-2.5 rounded-full ml-4 transition-all duration-500 bg-white text-black hover:bg-primary hover:text-white cursor-pointer"
          >
            Login
          </button>
        )}
      </div>

      {/* Mobile Menu Button */}
      <div className="flex items-center gap-3 md:hidden">
        <svg
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="h-6 w-6 cursor-pointer"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <line x1="4" y1="6" x2="20" y2="6" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="18" x2="20" y2="18" />
        </svg>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 left-0 w-full h-screen bg-white text-base flex flex-col md:hidden items-center justify-center gap-6 font-medium text-gray-800 transition-all duration-500 ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <button
          className="absolute top-4 right-4"
          onClick={() => setIsMenuOpen(false)}
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {navLinks.map((link, i) => (
          <Link key={i} to={link.path} onClick={() => setIsMenuOpen(false)}>
            {link.name}
          </Link> //Link component for navigation links in the mobile menu so no page reload
        ))}

        <button className="border px-4 py-1 text-sm font-light rounded-full cursor-pointer transition-all">
          Owner
        </button>

        {user ? (
          <>
            <button
              onClick={() => {
                navigate("/my-bookings");
                setIsMenuOpen(false);
              }}
              className="cursor-pointer"
            >
              My Bookings
            </button>
            <button
              onClick={() => {
                logout();
                setIsMenuOpen(false);
              }}
              className="px-8 py-2.5 rounded-full bg-red-500 text-white cursor-pointer"
            >
              Logout
            </button>
          </>
        ) : (
          <button
            onClick={() => {
              navigate("/login");
              setIsMenuOpen(false);
            }}
            className="px-8 py-2.5 rounded-full bg-white text-black hover:bg-primary hover:text-white transition-all duration-500 "
          >
            Login
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;