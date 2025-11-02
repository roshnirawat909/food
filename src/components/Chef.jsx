
import React, { useContext } from "react";
import { MyStore } from "../Context/MyContext";
import { useNavigate } from "react-router";
import ChefDetailCard from '../cards/ChefDetailCard'
import ChefCard from '../cards/ChefCard'

const Chef = () => {
  let { chefsData, setChefsData } = useContext(MyStore);
  let navigate = useNavigate();

  const chefsDetail = [
    {
    id: 1,
    name: 'Gordon Ramsay',
    bio: 'A world-renowned chef known for his fiery personality and Michelin-starred restaurants.',
    img: 'https://placehold.co/400x400/f87171/ffffff?text=Chef+G',
    recipes: 'Chocolate lava cake',
    cookingTime:30
  },
  {
    id: 2,
    name: 'Massimo Bottura',
    bio: 'An Italian restaurateur and the chef patron of Osteria Francescana, a three-Michelin-star restaurant.',
    img: 'https://placehold.co/400x400/60a5fa/ffffff?text=Chef+M',
    recipes: 'italian',
    cookingTime:30
  },
  {
    id: 3,
    name: 'Clare Smyth',
    bio: 'The first and only female chef to run a restaurant with three Michelin stars in the UK.',
    img: 'https://placehold.co/400x400/34d399/ffffff?text=Chef+C',
    recipes: 'Pizza',
     cookingTime:30
  },
];

  return (
    <>
      <div className="flex justify-end p-4 ">
        <button onClick={(() => navigate("/Chef/detail/:name"))} className=" bg-green-500 px-6 py-3  text-white    rounded font-bold">Add Chef</button>
      </div>
      <div className="animate-fade-in w-full  ">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Our Culinary Experts</h2>
        <div className="flex flex-col p-6 gap-4">
          {chefsDetail.map((chef,id) => (
            <div key={id} className=" bg-white p-8 rounded-2xl shadow-lg gap-8">
              <img
                src={chef.img}
                alt={chef.name}
                className="w-40 h-40 rounded-full object-cover mx-auto md:mx-0 flex-shrink-0 mb-6 md:mb-0 border-4 border-rose-200"
              />
              <div className="flex-grow text-center md:text-left">
                <h3 className="text-2xl font-bold text-green-400">{chef.name}</h3>
                <p className="text-gray-600 mt-2 mb-4 ">{chef.bio}</p>
                <h4 className="font-semibold text-gray-700 mb-2">Signature Recipes:</h4>
                <p className="text-gray-600 mt-2 mb-4  capitalize">{chef.recipes}</p>
                <p className="text-gray-600 mt-2 mb-4  capitalize">CookingTime: {chef.cookingTime}</p>
                
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="min-h-screen w-full flex gap-5 p-4">
                {chefsData.length ? (
                   chefsData.map((elem, i) => {
                        return <ChefCard key={i} elem={elem} />;
                    })
                ) : (
                    <div className="h-100 w-full flex justify-center items-center">
                        <h1 className="font-bold text-6xl text-center">
                            No chefs Added here
                        </h1>
                    </div>
                )}
            </div>
    </>
  );
};
export default Chef;