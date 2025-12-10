import { useState } from "react";

function Navbar({ setText, asd }) {
  //const [value,setValue]=useState("")

  return (
    <div>
      <div
        id="navbar"
        className="md:flex md:gap-[10rem] md:p-[25px] fixed top-0 bg-black w-full  z-[100]"
      >
        <div className="flex gap-3 items-center justify-center md:p-0 p-6 ">
          <img src="/image.png" alt="" className="md:h-[2rem] h-8" />
          <h1 className="md:text-2xl font-bold text-gray-500 text-3xl">
            FIND <span className="text-orange-700">RECIPE</span>
          </h1>
        </div>
        <div className="flex items-center md:justify-start justify-center p-2 ">
          <img
            src="/icons8-search-30 (1).png"
            alt=""
            className="h-6 relative md:left-10 left-3"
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
            className="border md:border-black outline-none md:p-3 md:w-130 md:rounded-full md:pl-11 bg-white md:text-xl w-[1050px] pl-12 p-2 rounded-xl text-xl ml-[-24px] md:ml-0"
          />
        </div>
      </div>
    </div>
  );
}

export default Navbar;
