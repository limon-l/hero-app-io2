import React from "react";
import Banner from "../Banner/Banner";
import Hero from "../Hero/Hero";
import Appps from "../Appps/Appps";
import { useLoaderData } from "react-router";

const Home = () => {
  const data = useLoaderData();
  console.log(data);

  return (
    <div>
      <Hero></Hero>
      <Banner></Banner>
      <Appps data={data}></Appps>
    </div>
  );
};

export default Home;
