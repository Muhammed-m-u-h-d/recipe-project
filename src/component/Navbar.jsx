import { useState } from "react";

function Navbar({ setText, asd }) {
  //const [value,setValue]=useState("")

  return (
    <div>
      <div
        id="navbar"
        className="lg:flex lg:gap-[10rem] lg:p-[25px] fixed top-0 bg-black w-full  z-[100]"
      >
        <div className="flex gap-3 items-center justify-center lg:p-0 p-6 ">
          <img src="/image.png" alt="" className="lg:h-[2rem] h-8" />
          <h1 className="lg:text-2xl font-bold text-gray-500 text-3xl">
            FIND <span className="text-orange-700">RECIPE</span>
          </h1>
        </div>
        <div className="flex items-center lg:justify-start justify-center p-2 ">
          <img
            src="/icons8-search-30 (1).png"
            alt=""
            className="h-6 relative lg:left-10 left-3"
          />
          <input
            type="text"
            placeholder="Search For Recipes"
            onChange={(e) => setText(e.target.value)}
            /* onKeyDown={(e)=>{
            if(e.key === "Enter"){
              setText(value);
            }
          }}*/
            className="border lg:border-black outline-none lg:p-3 lg:w-130 lg:rounded-full lg:pl-11 bg-white lg:text-xl w-[1050px] pl-12 p-2 rounded-xl text-xl ml-[-24px] lg:ml-0"
          />
        </div>
      </div>
    </div>
  );
}

export default Navbar;
