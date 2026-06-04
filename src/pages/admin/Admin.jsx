import React, { useMemo, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";

import Sidebar from "../../components/common/Sidebar";
import MobileBottomNav from "../../components/common/MobileBottomNav";
import Navbar from "../../components/common/Navbar";
import AdminDashboard from "../../components/admin//home/Dashboard";
import JobSeekerCard from "../../components/admin/user-management/jobseekers/JobSeekersCard";
import CompanyCard from "../../components/admin/user-management/recruiters/CompanyCard";
import CommunityUsersTable from "../../components/admin/user-management/community-users/CommunityUsersTable";
import ProfileView from "../../components/admin/user-management/community-users/user-profile/ProfileView";
import JobCard from "../../components/admin/job-management/JobCard";
import AppliedCandidates from "../../components/admin/job-management/JobAppliedCandidates";
import CommunityList from "../../components/admin/communities/CommunityList";
import CommmunityFeed from "../../components/admin/communities/community-feed/CommunityFeed";
import Loader from "../../components/common/Loader";
import { setUserType } from "../../redux/slices/authSlice";
import { useDispatch } from "react-redux";
const Dashboard = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const { sidebarOpen } = useSelector((state) => state.handle);
  dispatch(setUserType(null));
  const path = location.pathname;

  const isJobPage = path.includes("/jobs") && !path.includes("/startups");
  const isStartupPage = path.includes("/startups");
  const isCommunityPage = path === "/community";
  const isProfilePage = path.includes("/profile");
  const isRecruiterHeaderPage =
    path.includes("/your-startup") || path.includes("/dashboard");

  const sidebarWidth = useMemo(() => {
    if (sidebarOpen) return isJobPage ? 310 : 300;
    if (isCommunityPage || isProfilePage) return 140;
    if (path.includes("/admin")) return 0;
    return 240;
  }, [sidebarOpen, isJobPage, isCommunityPage, isProfilePage, path]);

  const outletWidthClass = `max-w-[calc(100vw-${sidebarWidth}px)]`;

  return (
    <Suspense fallback={<Loader />}>
      <div className="w-full">
        {/* Navbar */}
        <Navbar />

        {/* Desktop Sidebar */}
        <div className="hidden md:block">
          <Sidebar />
        </div>

        {/* Mobile Bottom Navigation */}
        <div className="md:hidden">
          <MobileBottomNav />
        </div>

        {/* Layout container */}
        <div
          className={`flex mt-25 sm:mt-14 pt-4 gap-x-${
            isCommunityPage
              ? "2"
              : isJobPage || isStartupPage || isRecruiterHeaderPage
              ? "0"
              : "0"
          } bg-offwhite-bg`}>
          {/* Sidebar space */}
          <motion.div
            initial={false}
            animate={{ width: sidebarWidth }}
            transition={{ duration: 0.4, type: "tween" }}
            className={`min-h-screen ${
              isCommunityPage ? "" : "bg-offwhite-bg"
            }`}>
            {(isJobPage ||
              (isStartupPage && !path.includes("/admin")) ||
              isRecruiterHeaderPage) && (
              <div className="h-[57px] bg-white-100 border-b border-lightgray-200" />
            )}
          </motion.div>

          {/* Main content */}
          <div
            className={`overflow-x-hidden w-full bg-offwhite-bg pr-${
              isJobPage || isStartupPage || isRecruiterHeaderPage ? "0" : "0"
            } ${outletWidthClass}`}>
            <Routes>
              <Route path="/dashboard" element={<AdminDashboard />} />
              <Route
                path="user-management/job-seekers"
                element={<JobSeekerCard />}
              />
              <Route
                path="user-management/founders-recruiters"
                element={<CompanyCard />}
              />
              <Route
                path="user-management/community-users"
                element={<CommunityUsersTable />}
              />
              <Route
                path="user-management/community-users/user-profile"
                element={<ProfileView />}
              />
              <Route path="job-management" element={<JobCard />} />
              <Route
                path="job-management/applied-candidates"
                element={<AppliedCandidates />}
              />
              <Route path="community-moderation" element={<CommunityList />} />
              <Route
                path="community-moderation/company-profile"
                element={<CommmunityFeed />}
              />
            </Routes>
          </div>
        </div>
      </div>
    </Suspense>
  );
};

export default Dashboard;
