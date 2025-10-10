import React from "react";
import { Link } from "react-router";
import Appp from "../Appp/Appp";

const Appps = ({ data = [], limit = 8 }) => {
  const visible = Array.isArray(data) ? data.slice(0, limit) : [];

  return (
    <div className="px-6 md:px-20 mb-4 md:mb-20">
      <h1 className="text-5xl font-bold text-center mb-4">Trending Apps</h1>
      <p className="text-center text-lg text-[rgba(0,0,0,0.5)]">
        Explore All Trending Apps on the Market developed by us
      </p>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 cursor-pointer">
        {visible.map((singleApp) => (
          <Appp key={singleApp.id} singleApp={singleApp} />
        ))}
      </div>

      {data.length > limit && (
        <div className="mt-8 flex justify-center">
          <Link
            to="/allapps"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-gradient-to-br from-[#632EE3] to-[#9F62F2] text-white hover:text-[17px]">
            Show more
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
