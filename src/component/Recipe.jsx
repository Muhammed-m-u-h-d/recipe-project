import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
//import Recipenav from "./Recipenav";
import Footer from "./Footer";


function Recipe() {
  const [data, setData] = useState({});
  const [array, setArray] = useState([]);
  const [inst, setInst] = useState([]);
  const { id } = useParams("id");

  useEffect(() => {
    axios
      .get(`https://dummyjson.com/recipes/${id}`)
      .then((res) => {
        // console.log(res.data);
        setData(res.data);
        setArray(res.data.ingredients);
        setInst(res.data.instructions);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <>
      
      <div
        className="bg-neutral-900 md:p-5 md:pt-5 text-white md:pb-30 p-5 pb-10"
        style={{ height: "100%" }}
      >
        <div className="md:bg-gray-500/5 md:rounded-xl grid  md:[grid-template-columns:450px_1fr_1fr]  md:p-6 gap-3 ">
          <div className="md:border md:border-gray-500   md:shadow-lg md:shadow-black md:p-6 lg:rounded-2xl  md:row-start-1 md:row-end-3 md:text-gray-500">
            <img
              src={data.image}
              alt=""
              className="md:h-100 md:w-110 rounded-2xl  md:bg-white hover:[box-shadow:0_50px_0px_0px_rgba(242,5,5,0.5)] duration-500 "
            />
            <h1 className="text-2xl pt-3 pb-3  font-semibold ">
              {data.name}
            </h1>
            <p className="text-lg">
              <span className="font-semibold">Cuisine :</span>
              {data.cuisine}
            </p>
            <p className="text-lg">
              <span className="font-semibold">Difficulty :</span>
              {data.difficulty}
            </p>
            <p className="text-lg">
              <span className="font-semibold">Rating</span> : {data.rating} ⭐ (
              {data.reviewCount} reviews)
            </p>
            <p className="text-lg">
              <span className="font-semibold">Servings :</span> {data.servings}
            </p>
            <p className="text-lg">
              <span className="font-semibold">Prep Time :</span>{" "}
              {data.prepTimeMinutes} min
            </p>
            <p className="text-lg">
              <span className="font-semibold">Cook Time</span> :{" "}
              {data.cookTimeMinutes} min
            </p>
            <p className="text-lg">
              <span className="font-semibold">Calories per Serving </span>:{" "}
              {data.caloriesPerServing} kcal
            </p>
            <p className="text-lg mb-1">
              <span className="font-semibold">Meal Type:</span>{" "}
              {data.mealType?.join(",")}
            </p>
          </div>
          <div className=" p-5 md:pt-5 md:pl-8 pt-2 rounded-xl border md:col-start-2 md:col-end-4 mt-5 md:mt-0">
            <p className="md:font-bold font-semibold pb-3 text-xl">ingredients : </p>
            <div>
              {array.map((val, i) => (
                <div key={i}>
                  <div className="text-lg">{val}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-gray md:p-10 p-8 pt-2 rounded-xl md:col-start-2 md:col-end-4 md:row-start-2 md:row-end-3 bg-red-500/30">
            <h1 className="md:font-bold font-semibold text-lg pb-3 ">Instructions : </h1>
            <ol className="list-decimal md:space md:text-lg">
              {inst.map((ins, a) => (
                <li key={a} className="pl-2 text-lg ">
                  {ins}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Recipe;
