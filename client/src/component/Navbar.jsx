
import React from "react";
import { Link } from "react-router-dom";

function Navbar() {

   // sessionStorage.setItem(`userName`, responce.data.user.name)

   const user = sessionStorage.getItem('userName');

  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo / Brand */}
        <h1 className="text-xl font-bold"><p className="text-red-500">Welcome {user}, it's </p>MyChatApp</h1>

        {/* Nav Links */}
        <ul className="flex space-x-6">
          <li>
            <Link
              to="/home"
              className="hover:text-gray-200 transition duration-200"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/chat-with-friend"
              className="hover:text-gray-200 transition duration-200"
            >
              Chat With Friend
            </Link>
          </li>
          <li>
            <Link
              to="/"
              className="hover:text-gray-200 transition duration-200"
            >
              Logout
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;








