import React from "react";

const LoadingSpinner = () => {
  return (
    <div className="flex justify-center items-center mt-20">
      <div className="w-12 h-12 border-4 border-[#9F62F2]/40 border-t-[#632EE3] rounded-full animate-spin"></div>
      <p className="ml-3 text-lg font-semibold text-[#632EE3]">
        Loading data...
      </p>
    </div>
  );
};

export default LoadingSpinner;
