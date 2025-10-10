import React, { useState } from "react";
import { Link } from "react-router";
import LoadingSpinner from "../LoadingSpinner/LoadingSpinner";

const Appp = ({ singleApp }) => {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <Link to={`/appdetails/${singleApp.id}`}>
      <div className="rounded-lg p-4 shadow-lg hover:shadow-2xl transition duration-300 bg-white flex flex-col">
        <div className="relative w-full h-48 sm:h-56 md:h-[230px] mb-4 overflow-hidden rounded-lg">
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
              <p>Loading...</p>
            </div>
          )}
          <img
            className={`w-full h-full object-cover rounded-lg transition-opacity duration-300 ${
              isLoading ? "opacity-0" : "opacity-100"
            }`}
            src={singleApp.image}
            alt={singleApp.title}
            onLoad={() => setIsLoading(false)}
          />
        </div>

        <h2 className="font-medium text-base sm:text-lg mb-3 line-clamp-2">
          {singleApp.title} : {singleApp.description}
        </h2>

        <div className="flex justify-between flex-wrap gap-3">
          <div className="flex gap-2 px-2.5 py-1.5 bg-gray-200 justify-center items-center rounded-lg text-sm sm:text-base">
            <img
              className="w-4 h-4"
              src="/src/assets/icon-downloads.png"
              alt="Downloads"
            />
            <p className="text-green-600">{singleApp.size}M</p>
          </div>
          <div className="flex gap-2 px-2.5 py-1.5 bg-orange-100 justify-center items-center rounded-lg text-sm sm:text-base">
            <img
              className="w-4 h-4"
              src="/src/assets/icon-ratings.png"
              alt="Rating"
            />
            <p className="text-orange-600">{singleApp.ratingAvg}</p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Appp;
