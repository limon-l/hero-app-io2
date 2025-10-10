import React from "react";
import Banner from "../Banner/Banner";
import Hero from "../Hero/Hero";
import Appps from "../Appps/Appps";
import { Suspense } from "react";
import { useLoaderData } from "react-router";

const Home = () => {
  const data = useLoaderData();

  return (
    <div>
      <Hero></Hero>
      <Banner></Banner>
      <Suspense
        fallback={<p className="text-center mt-10">Loading Data....</p>}>
        <Appps data={data} limit={8}></Appps>
      </Suspense>
    </div>
  );
};

export default Home;
