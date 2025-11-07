import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Helper for active link styling
  const getNavLinkClass = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded-md text-sm font-medium ${
      isActive
        ? "bg-gray-900 text-white"
        : "text-gray-300 hover:bg-gray-700 hover:text-white"
    }`;

  return (
    <nav className="bg-gray-800 shadow-lg fixed w-full z-10 top-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand/Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="text-white font-bold text-xl">
              YourLogo
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <NavLink to="/" className={getNavLinkClass} end>
                Gallery
              </NavLink>
              <NavLink to="/png-to-svg" className={getNavLinkClass}>
                PNG to SVG
              </NavLink>
              <NavLink to="/portrait-vector" className={getNavLinkClass}>
                Portrait Vector
              </NavLink>
              <NavLink to="/chatbot" className={getNavLinkClass}>
                Chatbot <span className="text-xs text-yellow-400">(Dev)</span>
              </NavLink>
            </div>
          </div>

          {/* Login/Signup Button */}
          <div className="hidden md:block">
            <Link
              to="/login"
              className="ml-4 px-3 py-2 rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
            >
              Login / Sign Up
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="bg-gray-800 inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {/* Icon for menu */}
              <svg
                className={`${isOpen ? "hidden" : "block"} h-6 w-6`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
              {/* Icon for close */}
              <svg
                className={`${isOpen ? "block" : "hidden"} h-6 w-6`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`${isOpen ? "block" : "hidden"} md:hidden`}
        id="mobile-menu"
      >
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          <NavLink to="/" className={getNavLinkClass} end>
            Gallery
          </NavLink>
          <NavLink to="/png-to-svg" className={getNavLinkClass}>
            PNG to SVG
          </NavLink>
          <NavLink to="/portrait-vector" className={getNavLinkClass}>
            Portrait Vector
          </NavLink>
          <NavLink to="/chatbot" className={getNavLinkClass}>
            Chatbot (Dev)
          </NavLink>
        </div>
        <div className="pt-4 pb-3 border-t border-gray-700">
          <Link
            to="/login"
            className="block w-full text-left px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
          >
            Login / Sign Up
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
