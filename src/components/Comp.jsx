import { ChartColumnBig } from "lucide-react";
import React from "react";
const Comp = (props) => {
  return (
    <div className="flex hover:bg-slate-700 hover:animate-pulse hover:font-medium  rounded-md p-1 gap-3 m-2 bg-slate-800 hover:cursor-pointer">
      <ChartColumnBig className="ml-3 text-white " />
      <h2 className="text-lime-100 select-none">{props.name}</h2>
    </div>
  );
};

export default Comp;
