import InProgressCard from "@/components/atoms/InProgressCard";

import React from "react";
 
const InProgressReports = () => {
 


  return (
    <div className="bg-white p-5 w-full rounded-md mt-5 border-dgray/20 border">
      <h1 className="font-semibold text-xl">Reports In Progress</h1>
      <p className="text-lgray text-xs">
        Reports currently being resolved
      </p>

    <div className="mt-5 max-h-[460px] overflow-auto">
       <InProgressCard/>
    </div>
 </div>);
};

export default InProgressReports;
