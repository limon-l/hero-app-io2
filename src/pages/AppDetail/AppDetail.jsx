import React, { useEffect, useState } from "react";
import { addToStored, getStoredApps } from "../../utility/addToList";
import { ToastContainer } from "react-toastify";

function AppDetail({ app }) {
  const [installed, setInstalled] = useState(false);
  const [hovered, setHovered] = useState(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const installedApps = getStoredApps();
    const isInstalled = installedApps.some((a) => a.id === app.id);
    setInstalled(isInstalled);
  }, [app.id]);

  const handleInstall = () => {
    if (!installed) {
      addToStored(app);
      setInstalled(true);
    }
  };

  return (
    <div>
      <ToastContainer position="top-right" autoClose={1500} />
      <div className="flex flex-col md:flex-row gap-6 items-center border-b pb-6">
        <img
          src={app.image}
          alt={app.title}
          className="w-[250px] h-[230px] rounded-sm shadow-md"
        />

        <div className="flex-1">
          <h2 className="text-2xl font-bold mb-1">{app.title}</h2>
          <p className="text-gray-600 mb-4">
            Developed by{" "}
            <span className="text-indigo-600 font-medium">
              {app.companyName}
            </span>
          </p>

          <div className="flex flex-wrap gap-8">
            <div>
              <img
                className="w-7"
                src="/src/assets/icon-downloads.png"
                alt=""
              />
              <p className="text-gray-500 text-sm my-2">Downloads</p>
              <p className="font-bold text-lg">{app.downloads}</p>
            </div>

            <div>
              <img className="w-7" src="/src/assets/icon-ratings.png" alt="" />
              <p className="text-gray-500 text-sm my-2">Average Ratings</p>
              <p className="font-bold text-lg">{app.ratingAvg}</p>
            </div>

            <div>
              <img className="w-7" src="/src/assets/icon-review.png" alt="" />
              <p className="text-gray-500 text-sm my-2">Total Reviews</p>
              <p className="font-bold text-lg">{app.reviews}</p>
            </div>
          </div>

          <button
            onClick={handleInstall}
            disabled={installed}
            className={`mt-4 px-6 py-2 rounded-lg font-semibold transition cursor-pointer ${
              installed
                ? "bg-gray-400 text-white cursor-not-allowed"
                : "bg-green-500 hover:bg-green-600 text-white"
            }`}>
            {installed ? "Installed" : `Install Now (${app.size} MB)`}
          </button>
        </div>
      </div>

      <div className="mt-6 border-b pb-6">
        <h3 className="text-lg font-semibold mb-3">Ratings</h3>
        <div className="space-y-3">
          {app.ratings
            .slice()
            .reverse()
            .map((rating, index) => (
              <div
                key={index}
                className="flex items-center gap-3"
                onMouseMove={(e) => {
                  setHovered(rating);
                  setTooltipPos({ x: e.clientX, y: e.clientY });
                }}
                onMouseLeave={() => setHovered(null)}>
                <p className="w-12 text-sm">{rating.name}</p>

                <div className="flex-1 relative h-4 bg-gray-100 rounded-xs overflow-hidden">
                  <div
                    className="absolute top-0 left-0 h-4 bg-orange-500 rounded-xs transition-all duration-300"
                    style={{
                      width: `${(rating.count / 12000) * 100}%`,
                    }}></div>
                </div>

                <p className="w-12 text-right text-sm text-gray-600">
                  {rating.count}
                </p>
              </div>
            ))}
        </div>

        {hovered && (
          <div
            className="fixed px-3 py-2 font-bold bg-black text-white text-md rounded-md pointer-events-none transition-opacity duration-200"
            style={{
              left: tooltipPos.x,
              top: tooltipPos.y,
              transform: "translate(-50%, -120%)",
            }}>
            {hovered.name} — {hovered.count}
          </div>
        )}
      </div>

      <div className="mt-6">
        <h3 className="text-lg font-semibold mb-2">Description</h3>
        <p className="text-gray-700 leading-relaxed">{app.description}</p>
      </div>
    </div>
  );
}

export default AppDetail;
