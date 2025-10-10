import React from "react";
import Banner from "../Banner/Banner";
import Hero from "../Hero/Hero";
import Appps from "../Appps/Appps";
import { Suspense } from "react";
import { useLoaderData } from "react-router";
import LoadingSpinner from "../LoadingSpinner/LoadingSpinner";

const Home = () => {
  const data = useLoaderData();

  return (
    <div>
      <Hero></Hero>
      <Banner></Banner>
      <Suspense fallback={<LoadingSpinner></LoadingSpinner>}>
        <Appps data={data} limit={8}></Appps>
      </Suspense>
    </div>
  );
};

export default Home;
