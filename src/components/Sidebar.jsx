import React from "react";
import Comp from "./Comp";

const Sidebar = () => {
    const name =[
        {Name : 'Sumit'},
        {Name : 'Rohit'},
        {Name : 'Rishabh'},
        {Name : 'Abhinav'}
    ];
  return(
   <div className="pl-2 sm:pl-4 w-2/3 sm:w-2/5 md:w-2/6 lg:w-1/5 lg:h-[calc(100vh-90px)] mt-4 lg:mt-0 rounded-2xl p-4 bg-slate-800">
    <div className="flex py-5 mx-auto shrink ">
        <img className="h-7 sm:h-8 px-" src="logo.png" alt="logo" />
        <h2 className="text-white text-2xl select-none">Designer</h2>
    </div>
    {name.map(function(elem){
        return <Comp name={elem.Name}/>
    })}
   


  </div>
  );
};

export default Sidebar;
