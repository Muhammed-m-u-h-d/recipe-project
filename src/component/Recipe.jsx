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
        className="bg-neutral-900 lg:p-5 lg:pt-5 text-white lg:pb-30 p-5 pb-10"
        style={{ height: "100%" }}
      >
        <div className="lg:bg-gray-500/5 lg:rounded-xl grid  lg:[grid-template-columns:450px_1fr_1fr]  lg:p-6 gap-3 ">
          <div className="lg:border lg:border-gray-500   lg:shadow-lg lg:shadow-black lg:p-6 lg:rounded-2xl  lg:row-start-1 lg:row-end-3 lg:text-gray-500">
            <img
              src={data.image}
              alt=""
              className="lg:h-100 lg:w-110 rounded-2xl  lg:bg-white hover:[box-shadow:0_50px_0px_0px_rgba(242,5,5,0.5)] duration-500 "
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
          <div className=" p-5 lg:pt-5 lg:pl-8 pt-2 rounded-xl border lg:col-start-2 lg:col-end-4 mt-5 lg:mt-0">
            <p className="lg:font-bold font-semibold pb-3 text-xl">ingredients : </p>
            <div>
              {array.map((val, i) => (
                <div key={i}>
                  <div className="text-lg">{val}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-gray lg:p-10 p-8 pt-2 rounded-xl lg:col-start-2 lg:col-end-4 lg:row-start-2 lg:row-end-3 bg-red-500/30">
            <h1 className="lg:font-bold font-semibold text-lg pb-3 ">Instructions : </h1>
            <ol className="list-decimal lg:space lg:text-lg">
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
