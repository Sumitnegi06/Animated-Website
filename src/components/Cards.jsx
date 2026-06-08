import React from "react";

const Cards = (props) => {
  return (
    <div className=" bg-slate-500 hover:bg-slate-600 h-40  w-80 flex  gap-2 hover:drop-shadow-xl/50 rounded-2xl">
      <div className="flex justify-evenly items-center gap-6 m-3 ml-4 ">
        <div>
          <img
            className="rounded-full hover:animate-spin h-32 w-32 object-top block mx-auto object-cover"
            src={props.image}
            alt=""
          />
        </div>
        <div className="flex flex-col hover:animate-bounce">
          <h2 className="font-semibold text-2xl text-white text-center select-none">
            {props.name}
          </h2>
          <p className="text-sm text-gray-400  text-center select-none">{props.job}</p>
          <button className="bg-white  text-black hover:animate-pulse  cursor-pointer hover:text-white rounded-2xl hover:bg-sky-400  px-7 py-1 mt-4 ">
            Message
          </button>
        
        </div>
      </div>
    </div>
  );
};

export default Cards;
