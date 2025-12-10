import React, { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "./Navbar";
import { Link } from "react-router-dom";
import Footer from "./Footer";

function Body() {
  const [data, setData] = useState([]);
  const [text, setText] = useState("");
  useEffect(() => {
    axios
      .get(`https://dummyjson.com/recipes`)
      .then((res) => {
        //  console.log(res.data.recipes);
        setData(res.data.recipes);
      })
      .catch((err) => console.log(err));
  }, []);

  const filterData = data.filter((val) =>
    val.name.toLowerCase().includes(text.toLowerCase())
  );

  return (
    <>
      <Navbar setText={setText}  />
      <div id="main" className=" bg-neutral-900 mt-[7rem]">
        <div className="bg-orange-500 md:h-70 h-50 flex justify-center items-center text-white md:text-5xl text-4xl font-bold rounded-b-3xl md:mb-0 mb-10 shadow-lg shadow-black">
          <div className="">COOK NOW</div>
        </div>

        <div id="rec-container" className=" md:p-10 p-4">
          <div id="reciepes" className="grid md:grid-cols-4 md:gap-5 gap-3 grid-cols-2">
             {filterData.length === 0 ? (
    <div className="col-span-full text-center text-gray-300 text-3xl py-10">
      No recipes found 🔍
    </div>
  ) : (
            filterData.map((val) => (
              <Link key={val.id} to={`/recipe/${val.id}`}>
                <div className="bg-neutral-800 rounded-2xl text-white text-center hover:scale-105 duration-300">
                  <img
                    src={val.image}
                    alt=""
                    className="rec-img rounded-2xl "
                  />

                  <div className="rec-details  md:p-4 p-2  ">
                    <div className="lg:hidden ">
                      {" "}
                      {val.name.length > 15
                        ? val.name.slice(0, 15) + "..."
                        : val.name}
                    </div>
                  {  <div className="lg:block hidden">{val.name}</div>}
                    <div className="md:block hidden">{val.cuisine} dish</div>
                    <div className="flex items-center justify-center md:gap-1 bg-neutral-700 rounded-full md:mt-3">
                      <img
                        src="/icons8-time-30.png"
                        alt=""
                        className="lg:h-5"
                      />
                      <div className="">{val.cookTimeMinutes} min</div>
                    </div>
                  </div>
                </div>
              </Link>
            ))
          )}
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
}

export default Body;


