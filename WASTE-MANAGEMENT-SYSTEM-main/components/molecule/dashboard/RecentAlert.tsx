import React from "react";
import RecentAlertCard from "./RecentAlertCard";
const RecentAlert = () => {
  return (
    <div className="bg-white p-5 w-full h-full rounded-md mt-3 border-dgray/20 border">
      <div>
        <h1 className="font-semibold text-xl">Recent Alerts</h1>
        <p className="text-lgray text-xs">Latest system notifications</p>
      </div>

      <div className="mt-3">
        <RecentAlertCard data={{ title: "Title", barangay : "Barangay", time : "Time", severity : "Critical" }} />
      </div>
    </div>
  );
};

export default RecentAlert;
