import React from "react";
import { useLoaderData, Link } from "react-router";

const AppDetails = () => {
  const app = useLoaderData();

  return (
    <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-lg p-6">
      <div className="flex flex-col md:flex-row gap-6 items-center border-b pb-6">
        <img
          src={app.image}
          alt={app.title}
          className="w-32 h-32 rounded-xl border shadow-md"
        />

        <div className="flex-1">
          <h2 className="text-2xl font-bold mb-1">{app.title}</h2>
          <p className="text-gray-600 mb-4">
            Developed by{" "}
            <a href="#" className="text-indigo-600 font-medium">
              {app.companyName}
            </a>
          </p>

          <div className="flex flex-wrap gap-8 text-center">
            <div>
              <Download className="mx-auto text-green-600" />
              <p className="font-bold text-lg">{app.downloads}</p>
              <p className="text-gray-500 text-sm">Downloads</p>
            </div>

            <div>
              <Star className="mx-auto text-orange-500" />
              <p className="font-bold text-lg">{app.ratingAvg}</p>
              <p className="text-gray-500 text-sm">Average Ratings</p>
            </div>

            <div>
              <MessageSquare className="mx-auto text-purple-500" />
              <p className="font-bold text-lg">{app.reviews}</p>
              <p className="text-gray-500 text-sm">Total Reviews</p>
            </div>
          </div>

          <button className="mt-4 bg-green-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-600 transition">
            Install Now ({app.size} MB)
          </button>
        </div>
      </div>

      <div className="mt-6 border-b pb-6">
        <h3 className="text-lg font-semibold mb-3">Ratings</h3>
        <div className="space-y-2">
          {app.ratings.map((r) => (
            <div key={r.name} className="flex items-center gap-2">
              <p className="w-16 text-sm">{r.name}</p>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-orange-500 h-3 rounded-full"
                  style={{ width: `${(r.count / 12000) * 100}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <h3 className="text-lg font-semibold mb-2">Description</h3>
        <p className="text-gray-700 leading-relaxed">{app.description}</p>
      </div>

      <Link
        to="/allapps"
        className="inline-block mt-6 bg-blue-600 text-white px-5 py-2 rounded-lg">
        ⬅ Back to All Apps
      </Link>
    </div>
  );
};

export default AppDetails;
