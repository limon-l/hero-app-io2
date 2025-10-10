import React from "react";

const Banner = () => {
  return (
    <div className="mb-6 md:mb-20 bg-gradient-to-br from-[#632EE3] to-[#9F62F2]">
      <div className="max-w-[1200px] mx-auto text-center text-white p-6 md:p-20">
        <h1 className="text-5xl font-bold">
          Trusted by Millions, Built for You
        </h1>
        <div className="flex flex-col md:flex-row justify-center items-center gap-6 w-[350px] mx-auto md:w-full">
          <div className="px-5 md:px-16 py-2 md:py-8">
            <p className="text-base text-[rgba(255,255,255,0.5)]">
              Total Downloads
            </p>
            <h2 className="my-4 text-xl md:text-[64px] font-extrabold leading-none">
              29.6M
            </h2>
            <p className="text-base text-[rgba(255,255,255,0.5)]">
              21% more than last month
            </p>
          </div>
          <div className="px-5 md:px-16 py-2 md:py-8">
            <p className="text-base text-[rgba(255,255,255,0.5)]">
              Total Reviews
            </p>
            <h2 className="my-4 text-xl md:text-[64px] font-extrabold leading-none">
              906K
            </h2>
            <p className="text-base text-[rgba(255,255,255,0.5)]">
              46% more than last month
            </p>
          </div>
          <div className="px-5 md:px-16 py-2 md:py-8">
            <p className="text-base text-[rgba(255,255,255,0.5)]">
              Active Apps
            </p>
            <h2 className="my-4 text-xl md:text-[64px] font-extrabold leading-none">
              132+
            </h2>
            <p className="text-base text-[rgba(255,255,255,0.5)]">
              31 more will Launch
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
