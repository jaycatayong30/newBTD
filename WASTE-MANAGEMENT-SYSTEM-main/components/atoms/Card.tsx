import React from "react";
import { Icon } from "@iconify/react";
import { cn } from "@/helper/general";
const Card = ({
  title,
  description,
  value,
  icon,
  iconColor,
  h1Style,
  h2Style,
  pStyle,
}: {
  title: string;
  description: string;
  value: string;
  icon: string;
  iconColor: string;
  h1Style?: string;
  h2Style?: string;
  pStyle?: string;
}) => {
  return (
    <div
      className="bg-white p-5 w-full rounded-md select-none  border-dgray/20 border">
      <div className="flex items-center gap-2 justify-between">
         <h1 className={cn(`text-sm font-medium text-dgray ${h2Style}`)}>{title}</h1>
         <Icon icon={icon} className={cn(`text-xl ${iconColor}`)} />
      </div>
    
      <h1 className={cn(`text-2xl font-semibold ${h1Style}`)}>{value}</h1>
      <p className={cn(`text-xs text-dgray ${pStyle}`)}>{description}</p>
    </div>
  );
};

export default Card;
