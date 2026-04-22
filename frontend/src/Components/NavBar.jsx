import React from "react";
import { Link } from "react-router-dom";

const NavBar = () => {
  return (
    <nav className="bg-white text-slate-900 shadow-sm border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center transition-all duration-300">
        <h1 className="text-xl font-bold text-blue-700 tracking-tight hover:scale-105 transition-transform cursor-pointer">Pixora.ai</h1>

        <div className="space-x-8 font-medium">
          <Link to="/" className="text-slate-600 hover:text-blue-600 hover:-translate-y-0.5 inline-block transition-all duration-300">
            Home
          </Link>
          <Link
            to="/gallery"
            className="text-slate-600 hover:text-blue-600 hover:-translate-y-0.5 inline-block transition-all duration-300"
          >
            Gallery
          </Link>
          <Link
            to="/about"
            className="text-slate-600 hover:text-blue-600 hover:-translate-y-0.5 inline-block transition-all duration-300"
          >
            About
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
