import React from "react";

const ProgressBar = ({
  data,
}: {
  data: { title: string; accuracy: number; color: string };
}) => {
  return (
    <div className="w-full mt-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xs">{data.title}</h1>
        <p className="text-xs">{data.accuracy}% of accuracy</p>
      </div>
      <div className="w-full mt-1 bg-dgray/20 h-2 rounded-full">
        <div
          style={{ width: `${data.accuracy}%` }}
          className={`${data.color} h-2 rounded-full transition-all`}
        ></div>
      </div>
    </div>
  );
};

export default ProgressBar;
