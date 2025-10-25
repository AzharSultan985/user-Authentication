import React, { useContext, useState, useEffect, useRef } from "react";
import { AuthContext } from "../context/Authcontext";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const { userInfo, HandleLogout } = useContext(AuthContext);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef();
  const navigate = useNavigate();

  const logoutHandler = async () => {
    const success = await HandleLogout();
    if (success) {
      navigate("/login");
    }
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="min-h-full bg-gray-900 text-white">
      {/* Navbar */}
      <nav className="bg-gray-800/70 shadow-md backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Left */}
            <div className="flex items-center space-x-10">
              <h1 className="text-lg font-bold text-white">CodeTrust By Azhar</h1>
              <div className="hidden md:flex space-x-6">
                <a href="#" className="px-3 py-2 text-sm font-medium text-gray-300 hover:text-white hover:bg-gray-700 rounded-md">Home</a>
                <a href="#" className="px-3 py-2 text-sm font-medium text-gray-300 hover:text-white hover:bg-gray-700 rounded-md">About</a>
              </div>
            </div>

            {/* Right - Profile */}
            <div className="relative flex items-center" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center space-x-2 focus:outline-none"
              >
                <img
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                  alt="Profile"
                  className="w-10 h-10 rounded-full border-2 border-indigo-500"
                />
                <span className="hidden sm:block text-sm font-medium text-gray-300">{userInfo?.name || "Guest"}</span>
                <svg className="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Dropdown */}
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-gray-800 rounded-md shadow-lg py-2 border border-white/20 z-50">
                  {userInfo ? (
                    <>
                      <div className="px-4 py-2 border-b border-white/20">
                        <p className="text-sm font-semibold text-white">{userInfo.name}</p>
                        <p className="text-xs text-gray-400 truncate">{userInfo.email}</p>
                      </div>
                      <button
                        onClick={logoutHandler}
                        className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-600 hover:text-white transition"
                      >
                        Logout
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => navigate("/login")}
                        className="w-full text-left px-4 py-2 text-sm text-green-500 hover:bg-green-600 hover:text-white transition"
                      >
                        Login
                      </button>
                      <button
                        onClick={() => navigate("/register")}
                        className="w-full text-left px-4 py-2 text-sm text-blue-500 hover:bg-blue-600 hover:text-white transition"
                      >
                        Register
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Welcome Badge */}
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 py-8 shadow-lg text-center">
        <div className="max-w-3xl mx-auto">
          <span className="text-xl font-semibold tracking-wide bg-white/10 px-4 py-2 rounded-full backdrop-blur-md border border-white/20 text-white">
            🎉 Welcome to Your Dashboard, <span className="text-yellow-300">{userInfo?.name || "Guest"}!</span>
          </span>
          <p className="mt-3 text-gray-200 text-sm">
            Manage your projects, explore analytics, and grow with <span className="font-semibold text-white">CodeTrust</span>.
          </p>
        </div>
      </header>
    </div>
  );
}
