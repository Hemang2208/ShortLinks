import React from "react";
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="overflow-auto bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 p-4 shadow-md select-none px-5">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-white text-2xl font-bold">ShortLinks</div>
        <ul className="flex space-x-5 items-center">
          <li className="text-white hover:text-gray-200 font-bold cursor-pointer transition duration-300 ease-in-out transform hover:scale-110">
            <Link href="/">Home</Link>
          </li>
          <li className="text-white hover:text-gray-200 font-bold cursor-pointer transition duration-300 ease-in-out transform hover:scale-110">
            <Link target="_blank" href="https://www.linkedin.com/in/hemang2208/">Owner</Link>
          </li>
        </ul>
      </div>
      <div className="border-t border-gray-300 mt-4"></div>
    </nav>
  );
};

export default Navbar;
