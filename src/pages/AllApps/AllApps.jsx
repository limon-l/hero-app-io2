import React, { Suspense } from "react";
import { useLoaderData, Link } from "react-router";
import Appp from "../Appp/Appp";

const AllApps = () => {
  const data = useLoaderData();
  return (
    <div className="px-20 mb-20">
      <h1 className="text-5xl font-bold text-center mb-4 mt-20">
        Our All Applications
      </h1>
      <p className="text-center text-lg text-[rgba(0,0,0,0.5)]">
        Explore All Apps on the Market developed by us. We code for Millions
      </p>
      <div className="mt-10 grid grid-cols-4 gap-5 cursor-pointer">
        <Suspense
          fallback={<h2 className="text-4xl font-bold">Loading Data....</h2>}>
          {data.map((singleApp) => (
            <Appp key={singleApp.id} singleApp={singleApp} />
          ))}
        </Suspense>
      </div>
    </div>
  );
};

export default AllApps;
