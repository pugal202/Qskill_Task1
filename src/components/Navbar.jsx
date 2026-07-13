import { FaSearch, FaBars, FaTimes } from "react-icons/fa";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer">
          <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">
            CN
          </div>

          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Coding Ninjas
            </h1>

            <p className="text-xs text-gray-500">
              Learn • Practice • Get Hired
            </p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <ul className="hidden lg:flex items-center gap-8 font-medium text-gray-700">
          <li className="cursor-pointer hover:text-orange-500 transition-all duration-300">
            Courses
          </li>

          <li className="cursor-pointer hover:text-orange-500 transition-all duration-300">
            Practice
          </li>

          <li className="cursor-pointer hover:text-orange-500 transition-all duration-300">
            Success Stories
          </li>

          <li className="cursor-pointer hover:text-orange-500 transition-all duration-300">
            Blog
          </li>
        </ul>

        {/* Right Side */}
        <div className="flex items-center gap-4">

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-2xl hover:text-orange-500 transition-all duration-300"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>

          {/* Search */}
          <button className="text-xl hover:text-orange-500 transition-all duration-300 hover:scale-110">
            <FaSearch />
          </button>

          {/* Desktop Login */}
          <button className="hidden lg:block border border-orange-500 text-orange-500 px-5 py-2 rounded-lg hover:bg-orange-500 hover:text-white transition-all duration-300 hover:scale-105">
            Login
          </button>

          {/* Desktop Register */}
          <button className="hidden lg:block bg-orange-500 text-white px-5 py-2 rounded-lg hover:bg-orange-600 transition-all duration-300 hover:scale-105">
            Register
          </button>

        </div>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white shadow-lg z-50">
          <ul className="flex flex-col items-center gap-5 py-6 font-medium">

            <li className="cursor-pointer hover:text-orange-500 transition-all duration-300">
              Courses
            </li>

            <li className="cursor-pointer hover:text-orange-500 transition-all duration-300">
              Practice
            </li>

            <li className="cursor-pointer hover:text-orange-500 transition-all duration-300">
              Success Stories
            </li>

            <li className="cursor-pointer hover:text-orange-500 transition-all duration-300">
              Blog
            </li>

            <button className="border border-orange-500 text-orange-500 px-6 py-2 rounded-lg hover:bg-orange-500 hover:text-white transition-all duration-300 hover:scale-105">
              Login
            </button>

            <button className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition-all duration-300 hover:scale-105">
              Register
            </button>

          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;