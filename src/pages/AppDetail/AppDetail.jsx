import React, { useEffect, useMemo, useState } from "react";
import { addToStored, getStoredApps } from "../../utility/addToList";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  Bar,
  ResponsiveContainer,
  BarChart,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const RatingsTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  const value = payload[0]?.value;
  return (
    <div className="px-3 py-1.5 rounded-md bg-black text-white text-sm shadow">
      {label} — {Number(value).toLocaleString()}
    </div>
  );
};

function AppDetail({ app }) {
  const [installed, setInstalled] = useState(false);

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

  const ratingsData = useMemo(() => {
    const list = Array.isArray(app?.ratings) ? app.ratings : [];
    return [...list].reverse().map((r) => ({ name: r.name, count: r.count }));
  }, [app?.ratings]);

  const axisMax = 12000;
  const ticks = [0, 3000, 6000, 9000, 12000];

  return (
    <div>
      <ToastContainer position="top-right" autoClose={1500} />

      <div className="flex flex-col md:flex-row gap-6 items-center border-b pb-6">
        <img
          src={app.image}
          alt={app.title}
          className="w-[250px] h-[230px] rounded-sm shadow-md object-cover"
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

        <div className="w-full h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={ratingsData}
              layout="vertical"
              margin={{ top: 8, right: 16, left: 8, bottom: 8 }}
              barCategoryGap={10}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis
                type="number"
                domain={[0, axisMax]}
                ticks={ticks}
                tick={{ fill: "#6b7280", fontSize: 12 }}
                axisLine={{ stroke: "#e5e7eb" }}
                tickFormatter={(v) => v.toLocaleString()}
              />
              <YAxis
                type="category"
                dataKey="name"
                tick={{ fill: "#6b7280", fontSize: 12 }}
                width={60}
                axisLine={false}
              />
              <Tooltip
                content={<RatingsTooltip />}
                cursor={{ fill: "rgba(0,0,0,0.04)" }}
              />
              <Bar
                dataKey="count"
                fill="#f97316"
                radius={[4, 4, 4, 4]}
                barSize={18}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-6">
        <h3 className="text-lg font-semibold mb-2">Description</h3>
        <p className="text-gray-700 leading-relaxed">{app.longDescription}</p>
      </div>
    </div>
  );
}

export default AppDetail;
