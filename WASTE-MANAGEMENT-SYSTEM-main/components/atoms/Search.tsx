import React from "react";

type SearchProps = {
  data: { name: string; values: string[] }[];
  setFilter: React.Dispatch<
    React.SetStateAction<any>
  >;
};

const Search = ({ data, setFilter }: SearchProps) => {
  return (
    <div className="flex items-center gap-4 bg-white p-3 mt-5 w-full rounded-md border-dgray/20 border">
      
      <input
        type="text"
        placeholder="Search..."
        onChange={(e) => setFilter((prev : any) => ({ ...prev, search: e.target.value }))}
        className="p-2 border-dgray/30 rounded-sm text-xs w-full border"
      />

      
      {data.map((item, index) => (
        <select
          key={index}
          className="p-[6.5px] border-dgray/30 rounded-sm text-xs w-full border px-2"
          onChange={(e) =>
            setFilter((prev : any) => ({ ...prev, [item.name]: e.target.value }))
          }>
          
          {item.values.map((value, idx) => (
            <option key={idx} value={value} >
              {value}
            </option>
          ))}
        </select>
      ))}
    </div>
  );
};

export default Search;
