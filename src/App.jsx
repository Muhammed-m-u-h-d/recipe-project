import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Body from "./component/Body";
import Recipe from "./component/Recipe";

const App = () => {

  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Body />} />
          <Route path="/recipe/:id" element={<Recipe />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
