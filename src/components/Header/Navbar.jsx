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
    <div className="shadow-md">
      <div className="navbar max-w-[1200px] mx-auto py-3">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content rounded-box z-[1] mt-3 w-52 p-2 shadow bg-white">
              {links}
            </ul>
          </div>
          <div className="flex gap-2 items-center">
            <img className="w-[40px]" src="/src/assets/logo.png" alt="logo" />
            <NavLink
              to="/"
              className="text-base font-bold bg-gradient-to-br from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
              HERO.IO
            </NavLink>
          </div>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu gap-8 menu-horizontal px-1 text-black text-base">
            {links}
          </ul>
        </div>
        <div className="navbar-end">
          <a
            href="https://github.com/limon-l"
            target="_blank"
            className="btn border-0 bg-gradient-to-br from-[#632EE3] to-[#9F62F2]">
            <i className="fa-brands fa-github mx-1"></i>Contribute
          </a>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
