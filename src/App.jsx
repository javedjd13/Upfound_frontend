import React, { useState } from "react";
import { Route, Routes, useParams } from "react-router";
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
// import Jobs from "./pages/Jobs";
import { useEffect } from "react";
import { useLocation } from "react-router";
import { Toaster } from "react-hot-toast";

import JobContainer from "./pages/jobs/JobContainer";
import PopularJobs from "./pages/jobs/PopularJobs";
import NewJobs from "./pages/jobs/NewJobs";
import BasedProfile from "./pages/jobs/BasedProfile";
import Startups from "./pages/jobs/Startups";

import StartupContainer from "./pages/startup/StartupContainer";
import CompanyOverview from "./pages/startup/CompanyOverview";
import StartupJobs from "./pages/startup/StartupJobs";
import CultureAndBenefits from "./pages/startup/CultureAndBenefits";   

// import CompanyOverview from "./components/startup/CompanyOverview";
// import StartupJobs from "./components/startup/StartupJobs";
// import CultureAndBenefits from "./components/startup/CultureAndBenefits";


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

      <Toaster position="top-center" reverseOrder={false} />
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

          {/* ----------- Jobs and Starup pages ------ */}
          <Route element={<JobContainer />}>
            <Route path="/jobs/popular" element={<PopularJobs />} />
            <Route path="/jobs/new" element={<NewJobs />} />
            <Route path="/jobs/based_profile" element={<BasedProfile />} />
            <Route path="/jobs/startups" element={<Startups />} />
          </Route>

          <Route element={<StartupContainer />}>
            <Route
              path="/startups/:startupId/overview"
              element={<CompanyOverview />}
            />
            <Route path="/startups/:startupId/jobs" element={<StartupJobs />} />
            <Route
              path="/startups/:startupId/jobs/:jobId"
              element={<StartupJobs />}
            />
            <Route
              path="/startups/:startupId/cultureandbenefits"
              element={<CultureAndBenefits />}
            />
          </Route>

          {/* <Route path="/jobs" element={<Jobs />}>
            <Route index element={<CompanyOverview />} />/
          </Route> */}

          {/* <Route path="/jobs/:startupId" element={<Jobs />} /> */}
          {/* <Route path="/jobs/:startupId/:jobId" element={<Jobs />} /> */}

          {/* <Route path="/jobs/:startupId" element={<Jobs />}>
            <Route index element={<CompanyOverview />} />
            <Route path="/jobs/:startupId/jobs" element={<StartupJobs />} />
            <Route
              path="/jobs/:startupId/startupJobs/:jobId"
              element={<StartupJobs />}
            />
            <Route
              path="/jobs/:startupId/jcultureAndBenefits"
              element={<CultureAndBenefits />}
            />
          </Route> */}
        </Route>
      </Routes>
    </div>
  );
}

export default App;
