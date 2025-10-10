import React, { useState, useEffect } from "react";
import { useLoaderData } from "react-router";
import { useSearchParams } from "react-router";
import Appp from "../Appp/Appp";
import LoadingSpinner from "../LoadingSpinner/LoadingSpinner";

const AllApps = () => {
  const data = useLoaderData();
  const apps = Array.isArray(data) ? data : data ? [data] : [];

  const [searchParams, setSearchParams] = useSearchParams();
  const initialQ = searchParams.get("q") || "";
  const [query, setQuery] = useState(initialQ);
  const [loading, setLoading] = useState(false);
  const [filteredApps, setFilteredApps] = useState(apps);

  useEffect(() => {
    if (query) setSearchParams({ q: query });
    else setSearchParams({});
  }, [query, setSearchParams]);

  useEffect(() => {
    setLoading(true);

    const timeout = setTimeout(() => {
      const q = query.trim().toLowerCase();
      if (!q) {
        setFilteredApps(apps);
      } else {
        const filtered = apps.filter((app) =>
          String(app.title || "")
            .toLowerCase()
            .includes(q)
        );
        setFilteredApps(filtered);
      }
      setLoading(false);
    }, 500);

    return () => clearTimeout(timeout);
  }, [query, apps]);

  return (
    <div className="px-6 md:px-20 mb-20">
      <h1 className="text-5xl font-bold text-center mb-4 mt-20">
        Our All Applications
      </h1>
      <p className="text-center text-lg text-[rgba(0,0,0,0.5)]">
        Explore All Apps on the Market developed by us. We code for Millions
      </p>
      <div className="my-4 flex flex-col-reverse md:flex-row justify-between items-center gap-4">
        <p className="font-bold text-lg">({filteredApps.length}) Apps Found</p>

        <label className="input bg-gray-200 flex items-center gap-2 px-3 py-2 rounded-md w-full md:w-auto">
          <svg
            className="h-5 w-5 opacity-60"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24">
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search apps by name…"
            className="bg-transparent outline-none flex-1"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="text-sm text-slate-600 hover:text-slate-800">
              Clear
            </button>
          )}
        </label>
      </div>
      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredApps.length > 0 ? (
            filteredApps.map((singleApp) => (
              <Appp key={singleApp.id} singleApp={singleApp} />
            ))
          ) : (
            <p className="text-slate-500 text-lg col-span-full text-center">
              No apps found{query ? ` for “${query}”` : ""}.
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default AllApps;
