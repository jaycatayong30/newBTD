import React from "react";

import PendingCard from "@/components/atoms/PendingCard";
const PendingReports = () => {
 

  return (
    <div className="bg-white p-5 w-full rounded-md mt-5 border-dgray/20 border">
      <h1 className="font-semibold text-xl">Pending Reports</h1>
      <p className="text-lgray text-xs">
        Reports awaiting assignment and action
      </p>

     <div className="mt-5 max-h-[460px] overflow-auto">
      <PendingCard/>
      <PendingCard/>
      <PendingCard/>
      <PendingCard/>
      <PendingCard/>
      <PendingCard/>
    </div>
 </div>);
};

export default PendingReports;
