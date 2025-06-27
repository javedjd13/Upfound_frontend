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

import YourJobContainer from "./pages/your-jobs/YourJobContainer";
import MyApplication from "./pages/your-jobs/MyApplication";
import MyInterviews from "./pages/your-jobs/MyInterviews";
import JobsAlert from "./pages/your-jobs/JobsAlert";
import SavedJobs from "./pages/your-jobs/SavedJobs";

// --------------- recruiters flow ------------------------

// import CompanyForm from "./components/your-startup/CompanyForm";
import YourStartup from "./pages/your-startup/YourStartup";
import DashboardContainer from "./pages/dashboard/DashboardContainer";
import YourProfile from "./pages/dashboard/YourProfile";
import TeamDetails from "./pages/dashboard/TeamDetails";
import ManagePostJob from "./pages/dashboard/ManagePostJob";
import PostJob from "./pages/dashboard/PostJob";
import CandidateDatabase from "./pages/dashboard/CandidateDatabase";

import { useSelector } from "react-redux";

function App() {
  const user = useSelector((state) => state.handle.user);
  // const user = "jobseeker";

  console.log("user:", user);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 10,
    });
  }, [location.pathname]);

  return (
    <div className="max-w-screen min-h-screen font-urbanist overflow-x-hidden text-black-100">
      {/* <JobseekerModal isOpen={showModal} onClose={handleClose} onYes={handleYes} /> */}
      {/* <Navbar/> check
      <Sidebar/> */}

      <Toaster position="top-center" reverseOrder={false} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<SignUp />} />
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

          {user === "jobseeker" && (
            <>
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
                <Route
                  path="/startups/:startupId/jobs"
                  element={<StartupJobs />}
                />
                <Route
                  path="/startups/:startupId/jobs/:jobId"
                  element={<StartupJobs />}
                />
                <Route
                  path="/startups/:startupId/cultureandbenefits"
                  element={<CultureAndBenefits />}
                />
              </Route>

              {/* ----------- Your Jobs Pages ------ */}

              {/* <Route element={<YourJobContainer />} /> */}

              <Route element={<YourJobContainer />}>
                <Route
                  path="/your-jobs/my-applications"
                  element={<MyApplication />}
                />
                <Route path="/your-jobs/saved-jobs" element={<SavedJobs />} />
                <Route
                  path="/your-jobs/my-interviews"
                  element={<MyInterviews />}
                />
                <Route
                  path="/your-jobs/job-alerts-settings"
                  element={<JobsAlert />}
                />
              </Route>
            </>
          )}

          {user === "recruiter" && (
            <>
              {/* --- your startup page ---- */}

              <Route path="/your-startup" element={<YourStartup />} />
              {/* ----- Recruiter Dashboard ------ */}

              <Route element={<DashboardContainer />}>
                <Route
                  path="/dashboard/your-profile"
                  element={<YourProfile />}
                />

                <Route
                  path="/dashboard/team-details"
                  element={<TeamDetails />}
                />

                <Route
                  path="/dashboard/manage-posted-jobs"
                  element={<ManagePostJob />}
                />

                <Route
                  path="/dashboard/manage-posted-jobs/:managePostJobId/responses"
                  element={<ManagePostJob />}
                />

                <Route path="/dashboard/post-jobs" element={<PostJob />} />

                <Route
                  path="/dashboard/candidate-database"
                  element={<CandidateDatabase />}
                />
              </Route>
            </>
          )}
        </Route>
      </Routes>
    </div>
  );
}

export default App;
