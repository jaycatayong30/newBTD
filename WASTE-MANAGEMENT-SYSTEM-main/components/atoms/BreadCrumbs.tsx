import React from "react";

const BreadCrumbs = ({
  selection,
  setChoice,
  choice,
}:{
  selection: string[];
  setChoice: (params : string) => void;
  choice: string;
}) => {
  return (
    <div className="flex items-center gap-2 select-none bg-llgray/5 w-fit px-1.5 py-1.5 rounded-sm">
      {selection?.map((choices, index) => (
        <div key={index} onClick={()=>setChoice(choices)} className={`${choice == choices ? "bg-white transition-all" : ""} px-4 py-1.5 rounded-sm cursor-pointer`}>
          <p className="text-dgray text-xs font-medium ">{choices}</p>
        </div>
      ))}
    </div>
  );
};

export default BreadCrumbs;
