import React from "react";
import { Route , Routes } from "react-router";
import Home from "./pages/Home";
import SignUp from "./pages/auth/SignUp";
import VerifyPhone from "./pages/auth/VerifyPhone";
import CreateProfile1 from "./pages/auth/CreateProfile1";
import CreateProfile2 from "./pages/auth/CreateProfile2";
import "./App.css";

function App() {
  return (
    <div className="w-screen min-h-screen font-inter  overflow-x-hidden text-black-100">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/verify-phone" element={<VerifyPhone />} />
        <Route path="/create-profile1" element={<CreateProfile1 />} />
        <Route path="/create-profile2" element={<CreateProfile2 />} />
      </Routes>
    </div>
  );
}

export default App;
