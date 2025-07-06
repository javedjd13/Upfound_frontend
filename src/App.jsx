import React, { useEffect, Suspense } from "react";
import { Route, Routes, useLocation } from "react-router";
import { useSelector } from "react-redux";
import { Toaster } from "react-hot-toast";
import Layout from "./components/common/Layout";

// ✅ Eager load homepage (most critical, so no delay)
import Home from "./pages/Home";
import OpenRoute from "./components/auth/OpenRoute";
import PrivateRoute from "./components/auth/PrivateRoute";

// ✅ Lazy load everything else
const SignUp = React.lazy(() => import("./pages/auth/SignUp"));
const VerifyPhone = React.lazy(() => import("./pages/auth/VerifyPhone"));
const CreateProfile1 = React.lazy(() => import("./pages/auth/CreateProfile1"));
const CreateProfile2 = React.lazy(() => import("./pages/auth/CreateProfile2"));

const Community = React.lazy(() => import("./pages/Community"));
const JobseekerProfile = React.lazy(() =>
  import("./pages/profile/JobseekerProfile")
);
// const RecruiterProfile = React.lazy(() =>
//   import("./pages/profile/RecruiterProfile")
// );

const JobContainer = React.lazy(() => import("./pages/jobs/JobContainer"));
const PopularJobs = React.lazy(() => import("./pages/jobs/PopularJobs"));
const NewJobs = React.lazy(() => import("./pages/jobs/NewJobs"));
const BasedProfile = React.lazy(() => import("./pages/jobs/BasedProfile"));
const Startups = React.lazy(() => import("./pages/jobs/Startups"));

const StartupContainer = React.lazy(() =>
  import("./pages/startup/StartupContainer")
);
const CompanyOverview = React.lazy(() =>
  import("./pages/startup/CompanyOverview")
);
const StartupJobs = React.lazy(() => import("./pages/startup/StartupJobs"));
const CultureAndBenefits = React.lazy(() =>
  import("./pages/startup/CultureAndBenefits")
);

const YourJobContainer = React.lazy(() =>
  import("./pages/your-jobs/YourJobContainer")
);
const MyApplication = React.lazy(() =>
  import("./pages/your-jobs/MyApplication")
);
const SavedJobs = React.lazy(() => import("./pages/your-jobs/SavedJobs"));

const YourStartup = React.lazy(() =>
  import("./pages/your-startup/YourStartup")
);

const StartupPage = React.lazy(() =>
  import("./pages/your-startup/StartupPage")
);

const StartupForm = React.lazy(() =>
  import("./pages/your-startup/StartupForm")
);
const StartupPreviewForm = React.lazy(() =>
  import("./pages/your-startup/StartupPreviewFrom")
);
const DashboardContainer = React.lazy(() =>
  import("./pages/dashboard/DashboardContainer")
);
const YourProfile = React.lazy(() => import("./pages/dashboard/YourProfile"));
const TeamDetails = React.lazy(() => import("./pages/dashboard/TeamDetails"));
const ManagePostJob = React.lazy(() =>
  import("./pages/dashboard/ManagePostJob")
);
const PostJob = React.lazy(() => import("./pages/dashboard/PostJob"));
const CandidateDatabase = React.lazy(() =>
  import("./pages/dashboard/CandidateDatabase")
);

import Loader from "./components/common/Loader";

const App = () => {
  const userType = useSelector((state) => state.auth.userType);
  // const token = useSelector((state) => state.auth.token);
  // const newUser = useSelector((state) => state.auth.newUser);
  // const userProfile = useSelector((state) => state.profile.userProfile);
  // const companyProfile = useSelector((state) => state.profile.companyProfile);
  const location = useLocation();

  // console.log("userType:", userType);
  // console.log("newUser: ", newUser);
  // if (token) {
  //   console.log("token:", token);
  // }

  // if (userProfile) {
  //   console.log("userProfile:", userProfile);
  // }

  //  if(companyProfile){
  // console.log("companyProfile: ", companyProfile);
  //  }

  useEffect(() => {
    window.scrollTo({
      top: 10,
    });
  }, [location.pathname]);

  return (
    <div className="max-w-screen min-h-screen font-urbanist overflow-x-hidden text-black-100">
      <Toaster position="top-center" reverseOrder={false} />
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<Home />} />

          {/* ------------------ Open Routes ------------------ */}
          <Route
            path="/signup"
            element={
              <OpenRoute>
                <SignUp />
              </OpenRoute>
            }
          />
          <Route
            path="/login"
            element={
              <OpenRoute>
                <SignUp />
              </OpenRoute>
            }
          />
          <Route
            path="/verify-phone"
            element={
              <OpenRoute>
                <VerifyPhone />
              </OpenRoute>
            }
          />
          <Route path="/create-profile1" element={<CreateProfile1 />} />
          <Route path="/create-profile2" element={<CreateProfile2 />} />

          {/* ------------------ Protected Routes ------------------ */}
          <Route element={<PrivateRoute />}>
            <Route element={<Layout />}>
              {/* Common protected route */}
              <Route path="/community" element={<Community />} />

              {userType === "JOBSEEKER" && (
                <>
                  <Route path="/profile" element={<JobseekerProfile />} />

                  <Route element={<JobContainer />}>
                    <Route path="/jobs/popular" element={<PopularJobs />} />
                    <Route path="/jobs/new" element={<NewJobs />} />
                    <Route
                      path="/jobs/based_profile"
                      element={<BasedProfile />}
                    />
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

                  <Route element={<YourJobContainer />}>
                    <Route
                      path="/your-jobs/my-applications"
                      element={<MyApplication />}
                    />
                    <Route
                      path="/your-jobs/saved-jobs"
                      element={<SavedJobs />}
                    />
                  </Route>
                </>
              )}

              {userType === "RECRUITER" && (
                <>
                  <Route element={<YourStartup />}>
                    <Route path="/your-startup" element={<StartupPage/>} />
                    {/* <Route path="/your-startup" element={<StartupForm />} /> */}
                    {/* <Route
                      path="/your-startup/preview"
                      element={<StartupPreviewForm />}
                    /> */}
                  </Route>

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
          </Route>
        </Routes>
      </Suspense>
    </div>
  );
};

export default App;
