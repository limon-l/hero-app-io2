import React from "react";
import { useLoaderData, useParams, Link } from "react-router";
import AppDetail from "../AppDetail/AppDetail";

const AppDetails = () => {
  const apps = useLoaderData();
  const { id } = useParams();

  const app = apps.find((app) => app.id.toString() === id);

  return (
    <div className="my-10">
      <div className="max-w-[1200px] mx-auto p-6">
        <AppDetail app={app}></AppDetail>
        <Link
          to="/allapps"
          className="inline-block mt-6 bg-blue-600 text-white px-5 py-2 rounded-lg">
          ⬅ Back to All Apps
        </Link>
      </div>
    </div>
  );
};

export default AppDetails;
