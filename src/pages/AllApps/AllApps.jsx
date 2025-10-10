import React, { useMemo, useState, useEffect } from "react";
import { useLoaderData } from "react-router";
import { useSearchParams } from "react-router";
import Appp from "../Appp/Appp";

const AllApps = () => {
  const data = useLoaderData();
  const apps = Array.isArray(data) ? data : data ? [data] : [];

  const [searchParams, setSearchParams] = useSearchParams();
  const initialQ = searchParams.get("q") || "";
  const [query, setQuery] = useState(initialQ);

  useEffect(() => {
    if (query) setSearchParams({ q: query });
    else setSearchParams({});
  }, [query, setSearchParams]);

  const filteredApps = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return apps;
    return apps.filter((app) =>
      String(app.title || "")
        .toLowerCase()
        .includes(q)
    );
  }, [apps, query]);

  return (
    <div className="px-20 mb-20">
      <h1 className="text-5xl font-bold text-center mb-4 mt-20">
        Our All Applications
      </h1>
      <p className="text-center text-lg text-[rgba(0,0,0,0.5)]">
        Explore All Apps on the Market developed by us. We code for Millions
      </p>

      <div className="my-4 flex justify-between items-center">
        <p className="font-bold text-lg">({filteredApps.length}) Apps Found</p>

        <label className="input bg-gray-200 flex items-center gap-2 px-3 py-2 rounded-md">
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
            className="bg-transparent outline-none w-56"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="text-sm text-slate-600 hover:text-slate-800"
              aria-label="Clear search">
              Clear
            </button>
          )}
        </label>
      </div>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {filteredApps.length > 0 ? (
          filteredApps.map((singleApp) => (
            <Appp key={singleApp.id} singleApp={singleApp} />
          ))
        ) : (
          <p className="text-slate-500 text-lg col-span-full">
            No apps found{query ? ` for “${query}”` : ""}.
          </p>
        )}
      </div>
    </div>
  );
};

export default AllApps;
