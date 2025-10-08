import React from "react";

const Navbar = () => {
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
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content rounded-box z-1 mt-3 w-52 p-2 shadow">
              <li>
                <a>Home</a>
              </li>
              <li>
                <a>Apps</a>
              </li>
              <li>
                <a>Installation</a>
              </li>
            </ul>
          </div>
          <div className="flex gap-2 items-center">
            <img className="w-[40px]" src="/src/assets/logo.png" alt="" />
            <div>
              <a
                href="#"
                className="text-base font-bold bg-gradient-to-br from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
                HERO.IO
              </a>
            </div>
          </div>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu gap-8 menu-horizontal px-1 text-black text-base font-medium">
            <li>
              <a>Home</a>
            </li>
            <li>
              <a>Apps</a>
            </li>

            <li>
              <a>Installation</a>
            </li>
          </ul>
        </div>
        <div className="navbar-end ">
          <a className="btn border-0 bg-gradient-to-br from-[#632EE3] to-[#9F62F2]">
            <i class="fa-brands fa-github mx-1"></i>Contribute
          </a>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
