import React, { useState } from 'react'

function Recipenav() {
  const [text,setText]=useState("")
  console.log(text);
  
  return (
    <div>
      <div
      id="navbar"
      className="flex gap-[10rem] p-[10px] fixed top-0 bg-black w-full shadow z-[100] shadow-black"
    >
      <div className="logo flex gap-3 items-center">
        <img src="/image.png" alt="" className="h-[2rem]" />
        <h1 className="text-2xl font-bold text-gray-500 ">
          FIND <span className="text-orange-700">RECIPE</span>
        </h1>
      </div>
      <div className="flex items-center">
        <img
          src="/icons8-search-30 (1).png"
          alt=""
          className="h-6 relative left-10"
        />
        <input
          type="text"
          placeholder="Search For Recipes"
        onChange={(e)=>setText(e.target.value)}
         /* onKeyDown={(e)=>{
            if(e.key === "Enter"){
              setText(value);
            }
          }}*/
          className="border border-black outline-none p-3 w-130 rounded-full pl-12 bg-white text-xl"
        />
      </div>
    </div>
    

    </div>
  )
}

export default Recipenav
