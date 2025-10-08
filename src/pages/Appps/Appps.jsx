import React, { Suspense, useState } from "react";
import Appp from "../Appp/Appp";

const Appps = ({ data }) => {
  const [allApps, setAllApps] = useState([]);

  return (
    <div>
      <h1>All Apps Here</h1>
      <Suspense fallback={<span>Loading......</span>}>
        {data.map((singleApp) => (
          <Appp key={singleApp.id} singleApp={singleApp} />
        ))}
      </Suspense>
    </div>
  );
};

export default Appps;
