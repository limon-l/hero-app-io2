import React from "react";

import { createBrowserRouter } from "react-router";
import Root from "../pages/Root/Root";
import ErrorPage from "../pages/ErrorPage/ErrorPage";
import Home from "../pages/Home/Home";
import AllApps from "../pages/AllApps/AllApps";
import AppDetails from "../pages/AppDetails/AppDetails";
// import Appps from "../pages/Appps/Appps";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage></ErrorPage>,
    hydrateFallbackElement: <p>Loading Data...</p>,
    children: [
      {
        index: true,
        path: "./",
        loader: () => fetch("apps.json"),
        Component: Home,
      },
      {
        path: "./appdetails/:id",
        loader: () => fetch("apps.json"),
        Component: AppDetails,
      },
      {
        path: "./allapps",
        loader: () => fetch("apps.json"),
        Component: AllApps,
      },
    ],
  },
]);
