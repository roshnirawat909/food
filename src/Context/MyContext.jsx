
import { createContext, useState } from "react";

export const MyStore = createContext();

export const MyContextProvider = ({ children }) => {
  const [recipes, setRecipes] = useState(
    () => JSON.parse(localStorage.getItem("recipes")) || []
  );

   const [chefsData,setChefsData ] = useState(
    () => JSON.parse(localStorage.getItem("chefData")) || []
  );

 

  return (
    <MyStore.Provider value={{ recipes, setRecipes,chefsData,setChefsData}}>
      {children}
    </MyStore.Provider>
  );
};