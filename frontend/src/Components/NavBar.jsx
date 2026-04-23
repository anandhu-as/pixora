import React from "react";
import { Link } from "react-router-dom";

const NavBar = () => {
  return (
    <nav className="fixed w-full top-0 z-50 glass-panel border-b-0">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center transition-all duration-300">
        <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500 tracking-tight hover:scale-105 transition-transform cursor-pointer">
          Pixora.ai
        </h1>

        <div className="space-x-8 font-medium">
          <Link to="/" className="text-slate-300 hover:text-white hover:text-shadow-glow inline-block transition-all duration-300 relative group">
            Home
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
          </Link>
          <Link
            to="/gallery"
            className="text-slate-300 hover:text-white hover:text-shadow-glow inline-block transition-all duration-300 relative group"
          >
            Gallery
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
          </Link>
          <Link
            to="/about"
            className="text-slate-300 hover:text-white hover:text-shadow-glow inline-block transition-all duration-300 relative group"
          >
            About
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
