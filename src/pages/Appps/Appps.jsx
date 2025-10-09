import React, { Suspense, useState } from "react";
import Appp from "../Appp/Appp";

const Appps = ({ data }) => {
  const [allApps, setAllApps] = useState([]);

  return (
    <div className="px-20 mb-20">
      <h1 className="text-5xl font-bold text-center mb-4">Trending Apps</h1>
      <p className="text-center text-lg text-[rgba(0,0,0,0.5)]">
        Explore All Trending Apps on the Market developed by us
      </p>
      <div className="mt-10 grid grid-cols-4 gap-5 cursor-pointer">
        <Suspense fallback={<span>Loading......</span>}>
          {data.map((singleApp) => (
            <Appp key={singleApp.id} singleApp={singleApp} />
          ))}
        </Suspense>
      </div>
    </div>
  );
};

export default Appps;
