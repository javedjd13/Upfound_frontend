import React from "react";
import { Route, Routes } from "react-router";
import Home from "./pages/Home";
import SignUp from "./pages/auth/SignUp";
import VerifyPhone from "./pages/auth/VerifyPhone";
import CreateProfile1 from "./pages/auth/CreateProfile1";
import CreateProfile2 from "./pages/auth/CreateProfile2";
import "./App.css";
// import Navbar from "./components/common/Navbar";
// import Sidebar from "./components/common/Sidebar";
import Layout from "./components/common/Layout";
import Community from "./pages/Community";
import JobseekerProfile from "./pages/profile/JobseekerProfile";
import RecruiterProfile from "./pages/profile/RecruiterProfile";
import Jobs from "./pages/Jobs";
import { useEffect } from "react";
import { useLocation } from "react-router";


function App() {

  const user = "jobseeker";
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 10,
    });
  }, [location.pathname]);

  
  return (
    <div className="max-w-screen min-h-screen font-inter  overflow-x-hidden text-black-100">
      {/* <JobseekerModal isOpen={showModal} onClose={handleClose} onYes={handleYes} /> */}
      {/* <Navbar/> check
      <Sidebar/> */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/verify-phone" element={<VerifyPhone />} />
        <Route path="/create-profile1" element={<CreateProfile1 />} />
        <Route path="/create-profile2" element={<CreateProfile2 />} />

        {/* ---- Layout ---- */}

        <Route element={<Layout />}>
          <Route path="/community" element={<Community />} />
          <Route
            path="/profile"
            element={
              user === "jobseeker" ? <JobseekerProfile /> : <RecruiterProfile />
            }
          />
          <Route path="/jobs" element={<Jobs />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
