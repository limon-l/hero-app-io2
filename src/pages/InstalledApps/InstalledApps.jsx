import React, { useEffect, useState } from "react";
import { getStoredApps, removeFromStored } from "../../utility/addToList";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const LoadSpinner = () => (
  <div className="flex justify-center items-center py-10">
    <div className="w-12 h-12 border-4 border-gray-300 border-t-purple-500 rounded-full animate-spin"></div>
    <p className="ml-4 text-lg text-gray-600">Loading...</p>
  </div>
);

const InstalledApps = () => {
  const [installedApps, setInstalledApps] = useState([]);
  const [sortType, setSortType] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const apps = getStoredApps();
    const sortedBySize = [...apps].sort((a, b) => a.size - b.size);
    setInstalledApps(sortedBySize);
  }, []);

  const handleUninstall = (id) => {
    removeFromStored(id);
    setInstalledApps((prev) => prev.filter((app) => app.id !== id));
  };

  const handleSort = (type) => {
    setLoading(true);
    setTimeout(() => {
      let sortedApps = [...installedApps];
      if (type === "size-high") sortedApps.sort((a, b) => b.size - a.size);
      else if (type === "size-low") sortedApps.sort((a, b) => a.size - b.size);

      setInstalledApps(sortedApps);
      setSortType(type);
      setLoading(false);
    }, 500);
  };

  if (installedApps.length === 0) {
    return (
      <div className="text-center text-5xl font-medium mt-10 text-gray-600 my-10">
        No apps installed yet.
      </div>
    );
  }

  return (
    <div className="max-w-[1200px] mx-auto py-8 px-4 sm:px-6 md:px-20">
      <ToastContainer position="top-right" autoClose={1000} />
      <h1 className="text-5xl font-bold text-center my-4">
        Your Installed Apps
      </h1>
      <p className="text-center text-lg text-[rgba(0,0,0,0.5)] mb-6">
        Explore All Trending Apps on the Market developed by us
      </p>

      <div className="my-4 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="font-bold text-lg">{installedApps.length} Apps Found</p>

        <div className="dropdown dropdown-start w-40">
          <div
            tabIndex={0}
            role="button"
            className="btn bg-white text-black border border-gray-300 shadow-sm w-full">
            {sortType
              ? sortType === "size-high"
                ? "High → Low"
                : "Low → High"
              : "Sort By Size"}
          </div>
          <ul
            tabIndex={0}
            className="dropdown-content bg-white rounded-box w-full z-1 p-2 shadow-sm cursor-pointer border border-gray-200">
            <li
              className="p-2 hover:bg-gray-100"
              onClick={() => handleSort("size-low")}>
              Low to High
            </li>
            <li
              className="p-2 hover:bg-gray-100"
              onClick={() => handleSort("size-high")}>
              High to Low
            </li>
          </ul>
        </div>
      </div>

      {loading ? (
        <LoadSpinner />
      ) : (
        <div className="my-3">
          {installedApps.map((app) => (
            <div
              key={app.id}
              className="p-3 rounded-lg shadow-lg flex flex-col md:flex-row items-center md:justify-between bg-white mb-3 border-gray-200 border">
              <div className="flex gap-4 items-center mb-4 md:mb-0">
                <img className="w-24 h-20 rounded-lg" src={app.image} alt="" />
                <div>
                  <h1 className="font-medium text-xl mb-2">
                    {app.title} : {app.description}
                  </h1>
                  <div className="flex flex-wrap gap-4">
                    <div className="flex items-center gap-1 bg-gray-200 px-2.5 py-1.5 rounded-lg">
                      <img
                        className="w-4 h-4"
                        src="/src/assets/icon-downloads.png"
                        alt=""
                      />
                      <p className="text-md text-green-600">
                        {(app.downloads / 100000).toFixed(1)}M
                      </p>
                    </div>
                    <div className="flex items-center gap-1 bg-orange-100 px-2.5 py-1.5 rounded-lg">
                      <img
                        className="w-4 h-4"
                        src="/src/assets/icon-ratings.png"
                        alt=""
                      />
                      <p className="text-orange-400 text-md">{app.ratingAvg}</p>
                    </div>
                    <div className="flex items-center gap-1 bg-gray-100 px-2.5 py-1.5 rounded-lg">
                      <p className="text-gray-500 text-md">{app.size}MB</p>
                    </div>
                  </div>
                </div>
              </div>
              <button
                onClick={() => handleUninstall(app.id)}
                className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-900 transition cursor-pointer">
                Uninstall
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default InstalledApps;
