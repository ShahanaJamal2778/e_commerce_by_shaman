import React from "react";
import Logo from "../../assets/logo.png";
import { IoMdSearch } from "react-icons/io";
import { FaCartShopping } from "react-icons/fa6";
import { FaCaretDown } from "react-icons/fa";
import DarkMode from "./DarkMode";

const Menu = [
  { id: 1, name: "Home", link: "/home" },
  { id: 2, name: "Electronics", link: "/electronics" },
  { id: 3, name: "Kids Wear", link: "/kids" },
  { id: 4, name: "Mens Wear", link: "/men" },

  { id: 5, name: "Women Wear", link: "/women" },
];

const DropdownLinks = [
  { id: 1, name: "Trending Products", link: "/#" },
  { id: 2, name: "Best Selling", link: "/#" },
  { id: 3, name: "Top Rated", link: "/#" },
];

const Navbar = ({ handleOrderPopup }) => {
  return (
    <div className="shadow-md bg-white dark:bg-gray-900 dark:text-white duration-200 relative z-40">

      {/* Upper Navbar */}
      <div className="bg-[#985179] py-2 w-100">
        <div className="container flex justify-between items-center">
          <a href="#" className="flex items-center gap-0">
            <img
              src={Logo}
              alt="Logo"
              className="
      block
      w-12 h-12 sm:w-16 sm:h-16 md:w-24 md:h-24
      object-contain
      hover:scale-105 transition-transform duration-300
      dark:drop-shadow-[0_0_25px_rgba(255,255,255,0.45)]
    "
            />

            <span
              className="
      -ml-1 sm:-ml-2
      font-bold text-2xl sm:text-4xl
      bg-gradient-to-r from-indigo-400 via-purple-300 to-white
      bg-clip-text text-transparent
      tracking-wide
      dark:drop-shadow-[0_0_12px_rgba(180,140,255,0.7)]

    "
            >
              Shopsy
            </span>
          </a>

          {/* Search bar, Order button, DarkMode */}
          <div className="flex justify-between items-center gap-4">
            {/* Search */}
            <div className="relative group hidden sm:block">
              <input
                type="text"
                placeholder="search"
                className="w-[500px] sm:w-[400px] group-hover:w-[300px] transition-all duration-300 rounded-full border border-gray-300 px-2 py-1 focus:outline-none focus:border-1 focus:border-primary dark:border-gray-500 dark:bg-gray-800"
              />
              <IoMdSearch className="text-gray-500 group-hover:text-primary absolute top-1/2 -translate-y-1/2 right-3" />
            </div>

            {/* Order button */}
            <button
              onClick={handleOrderPopup}
              className="bg-gradient-to-r from-primary to-secondary transition-all duration-200 text-white py-1 px-3 sm:py-2 sm:px-6 rounded-full flex items-center gap-2 sm:gap-3 group"
            >
              <span className="group-hover:block hidden transition-all duration-200">Order</span>
              <FaCartShopping className="text-lg sm:text-xl text-white drop-shadow-sm cursor-pointer" />
            </button>

            <a href="/login" className="bg-gradient-to-r from-primary to-secondary inline-block hover:text-white hover:opacity-90 duration-200 py-1 px-3 sm:px-6 rounded-full text-white text-sm sm:text-base">
              Login
            </a>

            {/* Darkmode Switch */}
            <DarkMode />
          </div>
        </div>
      </div>

      {/* Lower Navbar */}
      <div data-aos="zoom-in" className="flex justify-center bg-white dark:bg-gray-900 py-2 sm:py-0">
        <ul className="flex flex-wrap justify-center items-center gap-3 sm:gap-4 w-full px-2 sm:px-0">
          {Menu.map((data) => (
            <li key={data.id}>
              <a href={data.link} className="inline-block px-2 sm:px-4 text-sm sm:text-base hover:text-primary duration-200">
                {data.name}
              </a>
            </li>
          ))}

          {/* Dropdown */}
          <li className="group relative cursor-pointer">
            <a href="#" className="flex items-center gap-[2px] py-2">
              Trending Products
              <FaCaretDown className="transition-all duration-200 group-hover:rotate-180" />
            </a>
            <div className="absolute z-[9999] hidden group-hover:block w-[200px] rounded-md bg-white p-2 text-black shadow-md">
              <ul>
                {DropdownLinks.map((data) => (
                  <li key={data.id}>
                    <a
                      href={data.link}
                      className="inline-block w-full rounded-md p-2 hover:bg-primary/20"
                    >
                      {data.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        </ul>
      </div>

    </div>
  );
};

export default Navbar;
