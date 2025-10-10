import React from "react";
import { useLoaderData, useParams, Link } from "react-router";
import AppDetail from "../AppDetail/AppDetail";
import AppNotFound from "../AppNotFound/AppNotFound";

const AppDetails = () => {
  const apps = useLoaderData();
  const { id } = useParams();

  const app = apps.find((app) => app.id.toString() === id);

  if (!app) {
    return <AppNotFound />;
  }

  return (
    <div className="my-10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
        <AppDetail app={app} />

        <div className="flex justify-center md:justify-start mt-6">
          <Link
            to="/allapps"
            className="inline-block bg-blue-600 text-white px-5 py-2 rounded-lg 
                       hover:bg-blue-700 transition text-sm sm:text-base">
            ⬅ Back to All Apps
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AppDetails;
