import React from "react";

const Banner = () => {
  return (
    <div className="mb-6 md:mb-20 bg-gradient-to-br from-[#632EE3] to-[#9F62F2]">
      <div className="max-w-[1200px] mx-auto text-center text-white p-6 md:p-20">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-10">
          Trusted by Millions, Built for You
        </h1>

        <div className="flex flex-col md:flex-row justify-center items-center gap-6 w-[90%] sm:w-[400px] md:w-full mx-auto">
          <div className="px-5 md:px-16 py-4 md:py-8 rounded-xl bg-gradient-to-br from-[#7F00FF] to-[#E100FF] w-full md:w-auto">
            <p className="text-sm sm:text-base text-[rgba(255,255,255,0.7)]">
              Total Downloads
            </p>
            <h2 className="my-3 md:my-4 text-2xl md:text-[64px] font-extrabold leading-none">
              29.6M
            </h2>
            <p className="text-sm sm:text-base text-[rgba(255,255,255,0.6)]">
              21% more than last month
            </p>
          </div>

          <div className="px-5 md:px-16 py-4 md:py-8 rounded-xl bg-gradient-to-br from-[#FF416C] to-[#FF4B2B] w-full md:w-auto">
            <p className="text-sm sm:text-base text-[rgba(255,255,255,0.7)]">
              Total Reviews
            </p>
            <h2 className="my-3 md:my-4 text-2xl md:text-[64px] font-extrabold leading-none">
              906K
            </h2>
            <p className="text-sm sm:text-base text-[rgba(255,255,255,0.6)]">
              46% more than last month
            </p>
          </div>

          <div className="px-5 md:px-16 py-4 md:py-8 rounded-xl bg-gradient-to-br from-[#11998E] to-[#38EF7D] w-full md:w-auto">
            <p className="text-sm sm:text-base text-[rgba(255,255,255,0.7)]">
              Active Apps
            </p>
            <h2 className="my-3 md:my-4 text-2xl md:text-[64px] font-extrabold leading-none">
              132+
            </h2>
            <p className="text-sm sm:text-base text-[rgba(255,255,255,0.6)]">
              31 more will Launch
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
