import React from 'react'
import { NavLink } from 'react-router';

const Navigation = () => {
  return (
    <div className=' flex  justify-between item-center gap-4 backdrop-blur-md shadow-md sticky top-0 z-10'>
        <div className="h-15 w-full bg-green-400 px-10 flex items-center justify-between">
 <h1 className="text-3xl  font-bold text-white  cursor-pointer">Food Shop</h1>

      <nav className="flex gap-10 text-xl">
        <NavLink
          className={({ isActive }) =>
            isActive ? "text-white font-bold" : "text-black font-bold"
          }
          to={"/"}
        >
          {" "}
          Home
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            isActive ? "text-white font-bold" : "text-black font-bold"
          }
          to={"/Chef"}
        >
          {" "}
         Chef
        </NavLink>
         <NavLink
          className={({ isActive }) =>
            isActive ? "text-white font-bold" : "text-black font-bold"
          }
       
          to={" /AddRecipe"}
        >
          {" "}
      AddRecipe
        </NavLink>
      </nav>
    </div>
    </div>
  )
}

export default Navigation;