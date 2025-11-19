import ResolvedCard from "@/components/atoms/ResolvedCard";
import React from "react";
 
const Resolved = () => {
 


  return (
    <div className="bg-white p-5 w-full rounded-md mt-5 border-dgray/20 border">
      <h1 className="font-semibold text-xl">Resolved Reports</h1>
      <p className="text-lgray text-xs">
       Successfully completed reports
      </p>

      <div className="mt-5 max-h-[460px] overflow-auto">
       <ResolvedCard/>
    </div>
 </div>);
};

export default Resolved;
