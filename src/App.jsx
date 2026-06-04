import React, { useEffect, Suspense } from "react";
import { Route, Routes, useLocation } from "react-router";
import { useSelector } from "react-redux";
import { Toaster } from "react-hot-toast";
import Layout from "./components/common/Layout";

// ✅ Eager load homepage (most critical, so no delay)
import Home from "./pages/Home";
import OpenRoute from "./components/auth/OpenRoute";
import PrivateRoute from "./components/auth/PrivateRoute";
import ProfileRoute from "./components/auth/ProfileRoute";
import ChatUI from "./components/community/ChatUI.jsx";
import CommunityProfileView from "./pages/profile/CommunityProfileView.jsx";
import AdminMain from "./pages/admin/Admin";
import Loader from "./components/common/Loader.jsx";
import ContactUs from "./components/home/ContactUs";
import AdminSignupForm from "./components/auth/AdminSignupForm.jsx";
import AdminDashboard from "./components/admin/home/Dashboard.jsx";
import JobSeekerCard from "./components/admin/user-management/jobseekers/JobSeekersCard";
import CompanyCard from "./components/admin/user-management/recruiters/CompanyCard";
import CommunityUsersTable from "./components/admin/user-management/community-users/CommunityUsersTable";
import ProfileView from "./components/admin/user-management/community-users/user-profile/ProfileView";
import JobCard from "./components/admin/job-management/JobCard";
import AppliedCandidates from "./components/admin/job-management/JobAppliedCandidates";
import CommunityList from "./components/admin/communities/CommunityList";
import CommmunityFeed from "./components/admin/communities/community-feed/CommunityFeed";
import CommunityBar from "./components/community/CommunityBar.jsx";
// import Community from "./pages/Community";
import NotFound from "./NotFound.jsx"; // 👈 your custom 404 component

// ✅ Lazy load everything else
const SignUp = React.lazy(() => import("./pages/auth/SignUp"));
// const AdminSignUpForm = React.lazy(() => import("./pages/auth/AdminSignUpForm"));
const VerifyPhone = React.lazy(() => import("./pages/auth/VerifyPhone"));
const CreateProfile1 = React.lazy(() => import("./pages/auth/CreateProfile1"));
const CreateProfile2 = React.lazy(() => import("./pages/auth/CreateProfile2"));

const Community = React.lazy(() => import("./pages/Community"));
const SharePostPopup = React.lazy(() =>
  import("./components/community/PopUp.jsx")
);
// sharePostPopup;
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

const JobApplicantsRecruiter = React.lazy(() =>
  import("./pages/dashboard/JobApplicantsRecruiter")
);

const App = () => {
  const userType = useSelector((state) => state.auth.userType);
  const token = useSelector((state) => state.auth.token);
  console.log("User type and Token Value in App.jsx", userType, token);

  // if (!userType || token === null) {`
  //   dispatch(setUserType(null));
  //   dispatch(setToken(null));
  //   console.log(
  //     "User Type:------------------>",
  //     userType,
  //     "Token:------------------>",
  //     token
  //   );
  // }

  const location = useLocation();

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

          <Route path="/contact-us" element={<ContactUs />} />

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
            path="/admin-signup"
            element={
              <OpenRoute>
                <AdminSignupForm />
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
          <Route
            path="/create-profile1"
            element={
              <ProfileRoute>
                <CreateProfile1 />
              </ProfileRoute>
            }
          />

          <Route path="/create-profile2" element={<CreateProfile2 />} />

          {/* ------------------ Protected Routes ------------------ */}
          <Route element={<PrivateRoute />}>
            <Route element={<Layout />}>
              {/* Common protected route */}
              <Route path="/home" element={<Community />} />
              <Route path="/community" element={<Community />} />
              <Route path="/community/*" element={<CommmunityFeed />} />

              {/* add popup here */}
              <Route path="/sharePostPopup" element={<SharePostPopup />} />
              <Route
                path="/community/view-profile/:id"
                element={<Community />}
              />
              <Route path="/chatui" element={<ChatUI />} />

              {/* ----------- JobSeeker routes ---------------- */}
              {/* {userType === "JOBSEEKER" && ( */}
              <>
                <Route path="/profile" element={<JobseekerProfile />} />
                <Route
                  path="/community-profile-view"
                  element={<CommunityProfileView />}
                />

                <Route element={<JobContainer />}>
                  <Route path="/jobs/popular" element={<PopularJobs />} />
                  <Route path="/jobs/new" element={<NewJobs />} />
                  <Route
                    path="/jobs/based_profile"
                    element={<BasedProfile />}
                  />
                  <Route path="/startups" element={<Startups />} />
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
                  <Route path="/my-applications" element={<MyApplication />} />
                  <Route path="/your-jobs/saved-jobs" element={<SavedJobs />} />
                </Route>
              </>
              {/* )} */}

              {/* ------------ recruiter routes ---------------- */}

              {/* {userType === "RECRUITER" && ( */}
              <>
                <Route element={<YourStartup />}>
                  <Route path="/your-startup" element={<StartupPage />} />
                  {/* <Route path="/your-startup" element={<StartupForm />} /> */}
                  <Route
                    path="/your-startup/preview"
                    element={<StartupPreviewForm />}
                  />
                </Route>

                <Route element={<DashboardContainer />}>
                  <Route
                    path="/dashboard/your-profile"
                    element={<YourProfile />}
                  />
                  {/* <Route
                      path="/dashboard/team-details"
                      element={<TeamDetails />}
                    /> */}
                  <Route
                    path="/dashboard/manage-posted-jobs"
                    element={<ManagePostJob />}
                  />
                  <Route
                    path="/dashboard/manage-posted-jobs/responses"
                    element={<JobApplicantsRecruiter />}
                  />
                  <Route path="/dashboard/post-jobs" element={<PostJob />} />
                  <Route
                    path="/dashboard/candidate-database"
                    element={<CandidateDatabase />}
                  />
                </Route>
              </>
              <>
                <Route path="admin/dashboard" element={<AdminDashboard />} />
                <Route
                  path="/admin/user-management/job-seekers"
                  element={<JobSeekerCard />}
                />
                <Route
                  path="/admin/user-management/founders-recruiters"
                  element={<CompanyCard />}
                />
                <Route
                  path="/admin/user-management/founders-recruiters/jobs"
                  element={<JobCard />}
                />
                <Route
                  path="/admin/user-management/community-users"
                  element={<CommunityUsersTable />}
                />
                <Route
                  path="/admin/user-management/community-users/user-profile"
                  element={<ProfileView />}
                />
                <Route path="/admin/job-management" element={<JobCard />} />
                <Route
                  path="/admin/job-management/applied-candidates"
                  element={<AppliedCandidates />}
                />
                <Route
                  path="/admin/community-moderation"
                  element={<CommunityList />}
                />
                <Route
                  path="/admin/community-moderation/company-profile"
                  element={<CommmunityFeed />}
                />
              </>
              {/* )} */}
            </Route>
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </div>
  );
};

export default App;
