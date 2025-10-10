import React, { useEffect, useMemo, useState } from "react";
import { addToStored, getStoredApps } from "../../utility/addToList";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import downloadIcon from "../../assets/icon-downloads.png";
import rating from "../../assets/icon-ratings.png";
import review from "../../assets/icon-review.png";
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
      {label} — {Number(value)}
    </div>
  );
};

const useIsSmall = () => {
  const [isSmall, setIsSmall] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 640 : false
  );
  useEffect(() => {
    const onResize = () => setIsSmall(window.innerWidth < 640);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return isSmall;
};

function AppDetail({ app }) {
  const [installed, setInstalled] = useState(false);
  const isSmall = useIsSmall();

  useEffect(() => {
    const installedApps = getStoredApps();
    const isInstalled = installedApps.some((a) => a.id === app.id);
    setInstalled(isInstalled);
  }, [app.id]);

  const handleInstall = () => {
    if (!installed) {
      addToStored(app);
      setInstalled(true);
      toast.success("Installed successfully!");
    }
  };

  const ratingsData = useMemo(() => {
    const list = Array.isArray(app?.ratings) ? app.ratings : [];
    return [...list].reverse().map((r) => ({ name: r.name, count: r.count }));
  }, [app?.ratings]);

  const xMax = useMemo(() => {
    const max = Math.max(0, ...ratingsData.map((d) => d.count));
    const step = 1000;
    return Math.ceil(max / step) * step || step;
  }, [ratingsData]);

  const ticks = useMemo(() => {
    const parts = 4;
    const step = xMax / parts;
    return Array.from({ length: parts + 1 }, (_, i) => Math.round(i * step));
  }, [xMax]);

  const formatK = (v) => (v >= 1000 ? `${v / 1000}k` : v);

  const tickFontSize = isSmall ? 10 : 12;
  const yAxisWidth = isSmall ? 56 : 64;
  const barSize = isSmall ? 14 : 18;

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
      <ToastContainer position="top-right" autoClose={1000} />

      <div className="flex flex-col md:flex-row gap-6 items-center md:items-start border-b pb-6">
        <img
          src={app.image}
          alt={app.title}
          className="w-40 h-36 sm:w-56 sm:h-52 md:w-[250px] md:h-[230px] rounded-sm shadow-md object-cover"
        />

        <div className="flex-1 min-w-0">
          <h2 className="text-2xl font-bold mb-1 text-center md:text-left">
            {app.title}
          </h2>
          <p className="text-gray-600 mb-4 text-center md:text-left">
            Developed by{" "}
            <span className="text-indigo-600 font-medium">
              {app.companyName}
            </span>
          </p>

          <div className="flex flex-wrap gap-6 sm:gap-8 justify-center md:justify-start">
            <div className="text-center md:text-left">
              <img
                className="w-7 mx-auto md:mx-0"
                src={downloadIcon}
                alt="Downloads"
              />
              <p className="text-gray-500 text-sm my-2">Downloads</p>
              <p className="font-bold text-lg">{app.downloads / 100000}M</p>
            </div>

            <div className="text-center md:text-left">
              <img
                className="w-7 mx-auto md:mx-0"
                src={rating}
                alt="Average rating"
              />
              <p className="text-gray-500 text-sm my-2">Average Ratings</p>
              <p className="font-bold text-lg">{app.ratingAvg}</p>
            </div>

            <div className="text-center md:text-left">
              <img
                className="w-7 mx-auto md:mx-0"
                src={review}
                alt="Total reviews"
              />
              <p className="text-gray-500 text-sm my-2">Total Reviews</p>
              <p className="font-bold text-lg">{app.reviews / 1000}K</p>
            </div>
          </div>

          <button
            onClick={handleInstall}
            disabled={installed}
            className={`mt-4 px-6 py-2 rounded-lg font-semibold transition cursor-pointer w-full sm:w-auto ${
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

        <div className="w-full h-52 sm:h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={ratingsData}
              layout="vertical"
              margin={{ top: 8, right: 16, left: 8, bottom: 8 }}
              barCategoryGap={10}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />

              <XAxis
                type="number"
                domain={[0, xMax]}
                ticks={ticks}
                tick={{ fill: "#6b7280", fontSize: tickFontSize }}
                axisLine={{ stroke: "#e5e7eb" }}
                tickFormatter={formatK}
              />
              <YAxis
                type="category"
                dataKey="name"
                tick={{ fill: "#6b7280", fontSize: tickFontSize }}
                width={yAxisWidth}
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
                barSize={barSize}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-6">
        <h3 className="text-lg font-semibold mb-2">Description</h3>
        <p className="text-gray-700 leading-relaxed">
          {app.longDescription ?? app.description}
        </p>
      </div>
    </div>
  );
}

export default AppDetail;
