import React from "react";

function Footer() {
  return (
    <div className="bg-black">
      <div className="flex justify-center items-center gap-5 lg:gap-0 lg:pt-0 pt-10">
        <h1 className="lg:text-5xl text-3xl text-center font-bold text-gray-500   lg:p-10 ">
          FIND <span className="text-orange-700">RECIPE</span>
        </h1>
        <img src="/image.png" alt="" className="lg:h-15 h-12" />
      </div>
      <div className="lg:flex lg:justify-center">
        <p className="lg:text-sm lg:leading-relaxed  lg:max-w-3xl lg:mx-auto italic text-white hidden lg:block ">
          <strong>Disclaimer:</strong> The recipes provided on this website are
          for informational, educational, and entertainment purposes only. While
          we strive to provide accurate ingredients, cooking times, and
          nutritional information, results may vary depending on the brands,
          measurements, cooking methods, and individual preparation. Always
          check for potential allergens, dietary restrictions, or medical
          conditions before trying any recipe. This website does not offer
          medical advice, and the content should not be considered a substitute
          for professional medical, dietary, or nutritional guidance. By using
          this website, you agree to use the recipes at your own risk. The
          creators of this website are not responsible for any adverse effects
          or consequences resulting from following any recipe or instructions
          provided herein.
        </p>
        <p className="lg:text-sm lg:leading-relaxed  lg:max-w-3xl lg:mx-auto italic text-white lg:hidden p-5  ">
          <strong>Disclaimer:</strong>Recipes are for general information only.
          Ingredients, results, and cooking times may vary. Check for allergies
          and follow safe food practices. The creator is not responsible for any
          issues or outcomes from using these recipes.
        </p>
      </div>

      <p className="text-center  lg:mt-6 text-white bg-gray-500 lg:p-2 p-1 ">
        © 2025 Recipe App — All rights reserved.
      </p>
    </div>
  );
}

export default Footer;
