import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-purple-600">
          MyApp
        </Link>
        <div className="space-x-4">
          <Link
            to="/"
            className="text-gray-700 hover:text-purple-600 font-medium transition"
          >
            Home
          </Link>
          <Link
            to="/"
            className="text-gray-700 hover:text-purple-600 font-medium transition"
          >
            Dashboard
          </Link>
          <Link
            to="/signup"
            className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg font-semibold transition"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
