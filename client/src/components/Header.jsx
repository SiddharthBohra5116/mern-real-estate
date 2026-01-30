import React, { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
import { useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Header() {
  // Logic unchanged
  const navigate = useNavigate();
  const location = useLocation();
  const { currentUser } = useSelector((state) => state.user);
  const [searchTerm, setSearchTerm] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const urlParams = new URLSearchParams(window.location.search);
    urlParams.set("searchTerm", searchTerm);
    navigate(`/search?${urlParams.toString()}`);
  };

  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const searchTermFromUrl = urlParams.get("searchTerm");
    if (searchTermFromUrl) {
      setSearchTerm(searchTermFromUrl);
    }
  }, [location.search]);

  return (
    <header className="bg-white shadow-md border-b">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center group transition duration-150"
          >
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-blue-600">
              RealEstate
            </span>
          </Link>

          {/* Search */}
          <form
            onSubmit={handleSubmit}
            className="relative flex items-center w-full max-w-md mx-4 md:mx-6 py-1 rounded-full transition-all focus-within:ring-2 focus-within:ring-blue-400 focus-within:shadow-lg"
          >
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 rounded-full bg-gray-100 focus:outline-none focus:bg-white focus:ring-1 focus:ring-blue-300 transition-all duration-200 pl-10"
            />
            <button
              type="submit"
              className="absolute left-3 text-gray-500 hover:text-blue-600 transition-colors duration-200"
            >
              <FaSearch />
            </button>
          </form>

          {/* Nav Links */}
          <nav className="flex items-center gap-4">
            <Link
              to="/"
              className="hidden sm:inline-block px-3 py-2 text-gray-700 hover:text-blue-600 font-medium hover:bg-blue-50 rounded-lg transition-colors duration-200"
            >
              Home
            </Link>
            <Link
              to="/about"
              className="hidden sm:inline-block px-3 py-2 text-gray-700 hover:text-blue-600 font-medium hover:bg-blue-50 rounded-lg transition-colors duration-200"
            >
              About
            </Link>
            <Link
              to="/profile"
              className="flex items-center overflow-hidden"
            >
              {currentUser ? (
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="h-8 w-8 rounded-full bg-blue-100 border-2 border-blue-500 object-cover hover:scale-105 transition-all duration-200"
                />
              ) : (
                <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full text-sm font-medium transition-colors duration-200 shadow-md">
                  Sign in
                </button>
              )}
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
