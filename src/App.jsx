import Home from "./Components/Home";
import Navbar from "./Components/Navbar";
import { Routes,Route, BrowserRouter } from "react-router-dom";

import React from 'react'

export default function App() {
  return (
    <div>


      <BrowserRouter>

      <Routes>

        <Route path="/home" element={<Home/>}  />

        <Route path="/navbar" element={<Navbar/>}  />
        

        



      </Routes>
      
      
      
      </BrowserRouter>
      
    </div>
  )
}
