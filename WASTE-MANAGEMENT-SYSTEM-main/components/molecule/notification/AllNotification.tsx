import React from "react";

const AllNotification = ({children, title, description} : {children : React.ReactNode, title : string, description : string}) => {
  return (
    <div className="bg-white p-5 w-full rounded-md mt-5 border-dgray/20 border">
      <h1 className="font-semibold text-xl">{title}</h1>
      <p className="text-lgray text-xs">{description}</p>
      <div>
        {children}
      </div>
    </div>
  );
};

export default AllNotification;
