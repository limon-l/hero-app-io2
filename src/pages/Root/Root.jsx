import React, { Suspense } from "react";
import Navbar from "../../components/Header/Navbar";
import { Outlet } from "react-router";
import Footer from "../../components/FooterF/footer";
import LoadingSpinner from "../LoadingSpinner/LoadingSpinner";

const Root = () => {
  return (
    <div>
      <Navbar></Navbar>
      <Suspense fallback={<LoadingSpinner></LoadingSpinner>}>
        <Outlet></Outlet>
      </Suspense>
      <Footer></Footer>
    </div>
  );
};

export default Root;
