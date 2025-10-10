import React, { useEffect, useState } from "react";
import { getStoredApps, removeFromStored } from "../../utility/addToList";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const InstalledApps = () => {
  const [installedApps, setInstalledApps] = useState([]);
  const [sortType, setSortType] = useState("size");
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
    let sortedApps = [...installedApps];

    if (type === "size-high") {
      sortedApps.sort((a, b) => b.size - a.size);
    } else if (type === "size-low") {
      sortedApps.sort((a, b) => a.size - b.size);
    }

    setInstalledApps(sortedApps);
    setSortType(type);
  };

  if (installedApps.length === 0) {
    return (
      <div className="text-center text-5xl font-medium mt-10 text-gray-600 my-10">
        No apps installed yet.
      </div>
    );
  }

  return (
    <div className="max-w-[1200px] mx-auto py-8">
      <ToastContainer position="top-right" autoClose={1000} />
      <h1 className="text-5xl font-bold text-center my-4">
        Your Installed Apps
      </h1>
      <p className="text-center text-lg text-[rgba(0,0,0,0.5)]">
        Explore All Trending Apps on the Market developed by us
      </p>

      <div className="my-4 flex justify-between items-center">
        <p className="font-bold text-lg">{installedApps.length} Apps Found</p>
        <div className="dropdown dropdown-start">
          <div
            tabIndex={0}
            role="button"
            className="btn m-1 bg-white text-black border border-gray-300 shadow-sm w-36">
            {sortType.includes("high") ? "High → Low" : "Low → High"}
          </div>
          <ul
            tabIndex={0}
            className="dropdown-content bg-white rounded-box  w-36 z-1 p-2 shadow-sm cursor-pointer border border-gray-200">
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

      <div className="my-3">
        {installedApps.map((app) => (
          <div
            key={app.id}
            className="p-3 rounded-lg shadow-lg flex items-center justify-between bg-white mb-3 border-gray-200 border">
            <div className="flex gap-4 items-center">
              <img className="w-24 h-20 rounded-lg" src={app.image} alt="" />
              <div>
                <h1 className="font-medium text-xl mb-2">
                  {app.title} : {app.description}
                </h1>
                <div className="flex justify-start gap-5">
                  <div className="flex items-center gap-1">
                    <img
                      className="w-4 h-4"
                      src="/src/assets/icon-downloads.png"
                      alt=""
                    />
                    <p className="text-md text-green-600">
                      {(app.downloads / 100000).toFixed(1)}M
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <img
                      className="w-4 h-4"
                      src="/src/assets/icon-ratings.png"
                      alt=""
                    />
                    <p className="text-orange-400 text-md">{app.ratingAvg}</p>
                  </div>
                  <div className="flex items-center gap-1">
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
    </div>
  );
};

export default InstalledApps;
