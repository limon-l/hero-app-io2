import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const getStoredApps = () => {
  const stored = localStorage.getItem("installedApps");
  return stored ? JSON.parse(stored) : [];
};

const saveToStorage = (apps) => {
  localStorage.setItem("installedApps", JSON.stringify(apps));
};


const addToStored = (app) => {
  const storedApps = getStoredApps();
  const exists = storedApps.find((item) => item.id === app.id);

  if (exists) {
    toast.info("Already installed!");
    return;
  }

  storedApps.push(app);
  saveToStorage(storedApps);
  toast.success("App installed successfully!");
};

const removeFromStored = (id) => {
  const storedApps = getStoredApps().filter((app) => app.id !== id);
  saveToStorage(storedApps);
  toast.warn("App uninstalled!");
};

export { addToStored, getStoredApps, removeFromStored };
