import React from "react";
import Navbar from "../../components/Header/Navbar";
import Footer from "../../components/Footer/footer";
import { Link } from "react-router";
const ErrorPage = () => {
  return (
    <div className="flex flex-col">
      <Navbar></Navbar>
      <div className="flex flex-col justify-center items-center py-10">
        <img className="w-[500px]" src="/src/assets/error-404.png" alt="" />
        <h2 className="text-5xl text-center font-semibold mb-3">
          Oops, page not found!
        </h2>
        <p className="text-center text-lg text-[rgba(0,0,0,0.5)] mb-3">
          The page you are looking for is not available.
        </p>
        <Link to="/">
          <button className="bg-gradient-to-br from-[#632EE3] to-[#9F62F2] text-white font-medium text-center px-5 py-2 rounded-sm cursor-pointer">
            Go Back
          </button>
        </Link>
      </div>
      <Footer></Footer>
    </div>
  );
};

export default ErrorPage;
