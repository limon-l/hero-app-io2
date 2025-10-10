import React from "react";

const LoadingSpinner = () => {
  return (
    <div className="flex flex-col items-center justify-center h-[70vh] space-y-4">
      <div className="w-12 h-12 border-4 border-purple-400 border-t-transparent rounded-full animate-spin"></div>
      <h1 className="text-2xl font-semibold text-gray-600">Loading data...</h1>
    </div>
  );
};

export default LoadingSpinner;
