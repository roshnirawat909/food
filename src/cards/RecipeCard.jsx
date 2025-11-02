import React from "react";

const RecipeCard = ({ elem }) => {
  return (
  <div className="animate-fade-in ">
      <div className="grid  gap-2 p-2">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 ">
          <img className="w-full h-48   object-cover" src={elem.image} alt="" />
          <div className="p-6">
            <h1 className="text-xl capitalize font-bold text-gray-900 mb-2">{elem.recipeName}</h1>
            <p className="text-gray-600">{elem.ingredients}</p>
            <p className="text-gray-600">{elem.recipeItems}</p>
            <p>{elem.cookingTime}mins</p>
          </div>
          </div>
        </div>
      </div>

      );
};

      export default RecipeCard;