import React from "react";
import { NavLink } from "react-router";

const Navbar = () => {
  const activeClass =
    "relative font-semibold bg-gradient-to-br from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-full after:h-[2px] after:bg-gradient-to-br after:from-[#632EE3] after:to-[#9F62F2] p-0";
  const normalClass =
    "hover:bg-gradient-to-br from-[#632EE3] to-[#9F62F2] hover:bg-clip-text hover:text-transparent transition font-medium";

  const links = (
    <>
      <li>
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? activeClass : normalClass)}>
          Home
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/allapps"
          className={({ isActive }) => (isActive ? activeClass : normalClass)}>
          Apps
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/installed"
          className={({ isActive }) => (isActive ? activeClass : normalClass)}>
          Installation
        </NavLink>
      </li>
    </>
  );

  return (
    <nav className="shadow-md bg-white sticky top-0 z-50">
      <div className="navbar max-w-[1200px] mx-auto py-3 px-4">
        {/* ---------- Left: Brand + Dropdown ---------- */}
        <div className="navbar-start flex items-center gap-2">
          {/* Mobile Menu Button */}
          <div className="dropdown lg:hidden">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle text-gray-700">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content rounded-box z-[1] mt-3 w-56 p-3 shadow bg-white border border-gray-200 space-y-2 text-center">
              {links}
            </ul>
          </div>

          {/* Logo + Brand */}
          <div className="flex items-center gap-2">
            <img
              className="w-[36px] sm:w-[40px]"
              src="/src/assets/logo.png"
              alt="logo"
            />
            <NavLink
              to="/"
              className="text-lg sm:text-xl font-bold bg-gradient-to-br from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
              HERO.IO
            </NavLink>
          </div>
        </div>

        {/* ---------- Center: Navigation Links ---------- */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu gap-8 menu-horizontal px-1 text-black text-base">
            {links}
          </ul>
        </div>

        {/* ---------- Right: Button ---------- */}
        <div className="navbar-end">
          <a
            href="https://github.com/limon-l"
            target="_blank"
            rel="noreferrer"
            className="btn border-0 text-white bg-gradient-to-br from-[#632EE3] to-[#9F62F2] hover:scale-105 transition-transform duration-300 text-sm sm:text-base px-4 sm:px-6">
            <i className="fa-brands fa-github mx-1"></i> Contribute
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
