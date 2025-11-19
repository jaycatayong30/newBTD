import React, { ReactNode } from "react";
import { cn } from "@/helper/general";
const AuthPageWrapper = ({ children, className }: { children: ReactNode, className : string }) => {
  return <div className={cn(`${className} w-screen h-screen flex items-center justify-center text-center flex-col`)}>{children}</div>;
};

export default AuthPageWrapper;
