import React from "react";

const Hero = () => {
  return (
    <div className="text-center px-20 pt-20 max-w-[1200px] mx-auto">
      <div>
        <h1 className="text-4xl md:text-7xl font-extrabold text-[#001931] mb-4">
          We Build
          <br />{" "}
          <span className="bg-gradient-to-br from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
            Productive
          </span>{" "}
          Apps
        </h1>
        <p className="text-[#627382] mb-10">
          At HERO.IO , we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting.
          <br />
          Our goal is to turn your ideas into digital experiences that truly
          make an impact.
        </p>
        <div className="flex flex-col md:flex-row gap-4 mx-auto justify-center mb-10">
          <a target="_blank" href="https://play.google.com/store/games?hl=en">
            <button className="btn flex bg-white border-gray-200 shadow-sm text-black px-5 py-6 font-semibold text-xl">
              <img
                className="w-8"
                src="/src/assets/play-store.png"
                alt="G-play-store"
              />
              Play Store
            </button>
          </a>

          <a target="_blank" href="https://www.apple.com/app-store/">
            <button className="btn flex bg-white border-gray-200 shadow-sm text-black px-6 py-6 font-semibold text-xl">
              <img
                className="w-8"
                src="/src/assets/app-store.png"
                alt="G-play-store"
              />
              App Store
            </button>
          </a>
        </div>
      </div>
      <div className="flex justify-center">
        <img src="/src/assets/hero.png" alt="" />
      </div>
    </div>
  );
};

export default Hero;
