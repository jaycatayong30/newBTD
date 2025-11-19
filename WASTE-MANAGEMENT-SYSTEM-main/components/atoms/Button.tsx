import React from "react";
import { Icon } from "@iconify/react";
import { cn } from "@/helper/general";

interface ButtonProps {
  title: string;
  icon?: string;
  btnStyle?: string;
  iconStyle?: string | any;
  createTrigger?: () => void;
}

const Button: React.FC<ButtonProps> = ({
  title,
  icon = "material-symbols:add",
  btnStyle,
  iconStyle,
  createTrigger,
}) => {
  return (
    <button
      onClick={createTrigger}
      className={cn(
        btnStyle ?? "bg-white border border-dgray/20 hover:bg-llgray/10",
        
        "text-xs cursor-pointer px-3 py-1.5 flex items-center gap-2 rounded-sm hover:transition-all " )}>
      <Icon icon={icon} className={cn(iconStyle, "text-lg")} />
      {title}
    </button>
  );
};

export default Button;
