import React from 'react'
import {Routes,Route} from 'react-router'
import AddRecipe from '../components/AddRecipe'
import Home from '../components/Home'
import Chef from '../components/Chef'
import ChefDetailCard from '../cards/ChefDetailCard'

const AppRoutes = () => {
    return (
        <div>
            <Routes>
                <Route  path="/"  element={<Home/>}/>
                <Route  path="/Chef" element={<Chef/>}/>
                <Route  path=" /AddRecipe" element={<AddRecipe/>}/>
                <Route  path="/Chef/detail/:name" element={<ChefDetailCard/>}/>
            </Routes>
        </div>
    )
}

export default AppRoutes;