import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import { MyStore } from "../Context/MyContext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";

const AddRecipes = () => {
  const navigate = useNavigate();
  const { chefsData,setChefsData} = useContext(MyStore);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    let updatedChef = [...chefsData, data];
    setChefsData(updatedChef);
    localStorage.setItem("chefData", JSON.stringify(updatedChef));
    toast.success("chefDetail added successfully");
    navigate("/Chef");
  };

  return (
    <div className="max-w-xl mx-auto py-8">
      <form
        className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4"
        onSubmit={handleSubmit(onSubmit)}
        encType="multipart/form-data"
      >
        <h2 className="text-2xl mb-6 font-semibold">Add a Chef</h2>

        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Chef Name</label>
          <input
            {...register("name", { required: "chef name is required" })}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            type="text"
            placeholder="Enter chef name"
          />
          {errors.name && (
            <p className="text-red-500 text-xs italic">
              {errors.name.message}
            </p>
          )}
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Recipe</label>
          <input
            {...register("recipes", { required: "recipe name is required" })}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            type="text"
            placeholder="Enter recipe"
          />
          {errors.recipes && (
            <p className="text-red-500 text-xs italic">
              {errors.recipes.message}
            </p>
          )}
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">
            Cooking Time (minutes)
          </label>
          <input
            {...register("cookingTime", {
              required: "Cooking time is required",
              min: 1,
            })}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            type="number"
            min="1"
            placeholder="How many minutes?"
          />
          {errors.cookingTime && (
            <p className="text-red-500 text-xs italic">
              {errors.cookingTime.message}
            </p>
          )}
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 mb-2">Image</label>
          <input
            {...register("image", { required: "Recipe image is required" })}
            className="border rounded w-full p-2"
            type="url"
            placeholder="Image url"
            accept="image/*"
          />
          {errors.image && (
            <p className="text-red-500 text-xs italic">
              {errors.image.message}
            </p>
          )}
        </div>

        <button
          className="bg-green-400 hover:bg-green-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          type="submit"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default AddRecipes;