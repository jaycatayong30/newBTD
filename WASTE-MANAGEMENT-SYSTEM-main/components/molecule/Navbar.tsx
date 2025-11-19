import React from "react";
 
const Navbar = ({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) => {
  return (
    <div className="flex items-center justify-between select-none bg-white w-full  border-y-1 border-r-1 border-llgray/40 p-3">
      <div>
        <h1 className="font-semibold text-xl">{title}</h1>
        <p className="text-lgray text-xs">{description}</p>
      </div>
      <div className="flex justify-center gap-2 items-center">
        {children}
      </div>
    </div>
  );
};

export default Navbar;
