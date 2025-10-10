import React from "react";
import Navbar from "../../components/Header/Navbar";
import Footer from "../../components/FooterF/footer";
import { Link } from "react-router";
import appnotfound from "../../assets/App-Error.png";

const AppNotFound = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <div className="flex flex-col justify-center items-center flex-grow py-10 px-4 text-center">
        <img
          className="w-[280px] sm:w-[400px] md:w-[500px] mb-6"
          src={appnotfound}
          alt="404 Not Found"
        />
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-semibold mb-3">
          App not found!
        </h2>
        <p className="text-base sm:text-lg text-[rgba(0,0,0,0.5)] mb-6 max-w-md">
          The page you are looking for is not available.
        </p>
        <Link to="/allapps">
          <button className="bg-gradient-to-br from-[#632EE3] to-[#9F62F2] text-white font-medium text-center px-6 py-2.5 rounded-md hover:opacity-90 transition">
            Go Back
          </button>
        </Link>
      </div>
    </div>
  );
};

export default AppNotFound;
