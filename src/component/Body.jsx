import React, { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "./Navbar";
import { Link } from "react-router-dom";
import Footer from "./Footer";

function Body() {
  const [data, setData] = useState([]);
  const [asd,setAsd]=useState("abc")
    const [text,setText]=useState("")
  useEffect(() => {
    axios
      .get(`https://dummyjson.com/recipes`)
      .then((res) => {
      //  console.log(res.data.recipes);
        setData(res.data.recipes);
      })
      .catch((err) => console.log(err));
  }, []);
    
 const filterData = data.filter((val)=>(
         val.name.toLowerCase().includes(text.toLowerCase())
         
  ))
  


  return(
    <>
      <Navbar setText={setText} asd={asd} />
      <div id="main" className=" bg-neutral-900 mt-[7rem]">
        
        <div className="bg-orange-500 lg:h-70 h-50 flex justify-center items-center text-white lg:text-5xl text-4xl font-bold rounded-b-3xl lg:mb-0 mb-10 shadow-lg shadow-black">
          <div className="">COOK NOW</div>
        </div>
        
        <div id="rec-container" className=" lg:p-10 p-4">
          <div id="reciepes" className="grid lg:grid-cols-4 gap-5 grid-cols-2 gap-6">
            
            {filterData.map((val) => (
              <Link key={val.id} to={`/recipe/${val.id}`}>
                <div className="bg-neutral-800 rounded-2xl text-white text-center  lg:hover: scale-105 duration-900">
                  <img
                    src={val.image}
                    alt=""
                    className="rec-img rounded-2xl "
                  />
                  
                  <div className="rec-details  lg:p-4 p-2 ">
                    <div className="lg:hidden"> {val.name.length > 15 ? val.name.slice(0, 15) + "..." : val.name}</div>
                    <div className="lg:block hidden">{val.name}</div>
                    <div className="lg:block hidden">{val.cuisine} dish</div>
                    <div className="flex items-center justify-center lg:gap-1 bg-neutral-700 rounded-full lg:mt-3">
                      <img src="/icons8-time-30.png" alt="" className="lg:h-5" />
                      <div className="">{val.cookTimeMinutes} min</div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
}

export default Body;
