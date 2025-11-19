import React from "react";
 
interface SelectProps {
  selection : string[],
  setValue : React.Dispatch<React.SetStateAction<any>>
}

 
const Select : React.FC<SelectProps> = ({selection, setValue}) => {
  return (
    <select
     onChange={(e) => setValue(e.target.value)}
    className="text-xs p-1.5 border-dgray/30 border outline-none rounded-sm">
      {selection.map((item, index) => (
        <option key={index}>{item}</option>
      ))}
    </select>
  );
};

export default Select;
