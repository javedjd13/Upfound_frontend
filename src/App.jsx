import React from "react";
import { Route , Routes } from "react-router";
import Home from "./pages/Home";

import "./App.css";

function App() {
  return (
    <div className="w-screen min-h-screen font-inter  overflow-x-hidden text-black-100">
      <Routes>
        <Route path="/" element={<Home/>}/>
        
      </Routes>
    </div>
  );
}

export default App;
