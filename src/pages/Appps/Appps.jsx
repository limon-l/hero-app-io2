import React from "react";
import { Link } from "react-router";
import Appp from "../Appp/Appp";
import LoadingSpinner from "../LoadingSpinner/LoadingSpinner";

const Appps = ({ data = [], limit = 8, loading = false }) => {
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <LoadingSpinner />
      </div>
    );
  }

  const visible = Array.isArray(data) ? data.slice(0, limit) : [];

  return (
    <div className="px-4 sm:px-8 md:px-16 lg:px-20 mb-8 md:mb-20">
      <div className="text-center mb-6">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3">
          Trending Apps
        </h1>
        <p className="text-sm sm:text-base md:text-lg text-[rgba(0,0,0,0.5)] max-w-2xl mx-auto">
          Explore all trending apps on the market developed by us
        </p>
      </div>
      <div
        className="
        mt-8
        grid 
        grid-cols-1
        sm:grid-cols-2 
        md:grid-cols-3 
        lg:grid-cols-4 
        gap-5 
        cursor-pointer">
        {visible.map((singleApp) => (
          <Appp key={singleApp.id} singleApp={singleApp} />
        ))}
      </div>

      {data.length > limit && (
        <div className="mt-10 flex justify-center">
          <Link
            to="/allapps"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md 
                       bg-gradient-to-br from-[#632EE3] to-[#9F62F2] 
                       text-white font-medium hover:scale-105 transition">
            Show More
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>
        </div>
      )}
    </div>
  );
};

export default Appps;
