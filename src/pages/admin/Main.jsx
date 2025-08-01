import React, { useMemo, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";

import Sidebar from "../../components/common/Sidebar";
import Navbar from "../../components/common/Navbar";
import AdminDashboard from "../../components/admin/Dashboard";
import JobSeekerCard from "../../components/admin/user-management/JobSeekersCard";
import CompanyCard from "../../components/admin/user-management/CompanyCard"; 
import CommunityUsersTable from "../../components/admin/user-management/CommunityUsersTable";
import ProfileView from "../../components/admin/user-management/ProfileView";
import JobCard from "../../components/admin/JobCard";
import AppliedCandidates from "../../components/admin/JobAppliedCandidates"; 
import CommunityList from "../../components/admin/CommunityList"
import CommmunityFeed from "../../components/admin/CommunityFeed";
import Loader from "../../components/common/Loader"; // Ensure you have this component

const Dashboard = () => {
  const location = useLocation();
  const { sidebarOpen } = useSelector((state) => state.handle);

  const path = location.pathname;

  const isJobPage = path.includes("/jobs") && !path.includes("/startups");
  const isStartupPage = path.includes("/startups");
  const isCommunityPage = path === "/community";
  const isProfilePage = path.includes("/profile");
  const isRecruiterHeaderPage =
    path.includes("/your-startup") || path.includes("/dashboard");

  // Sidebar width logic
  const sidebarWidth = useMemo(() => {
    if (sidebarOpen) return isJobPage ? 310 : 300;
    if (isCommunityPage || isProfilePage) return 140;
    if (path.includes("/admin")) return 50;
    return 240;
  }, [sidebarOpen, isJobPage, isCommunityPage, isProfilePage, path]);

  const outletWidthClass = `max-w-[calc(100vw-${sidebarWidth}px)]`;

  return (
    <Suspense fallback={<Loader />}>
      <div className="w-full">
        {/* Top navbar and sidebar */}
        <Navbar />
        <Sidebar />

        <div
          className={`flex mt-14 pt-4 gap-x-${
            isCommunityPage
              ? "2"
              : isJobPage || isStartupPage || isRecruiterHeaderPage
              ? "0"
              : "10"
          } bg-offwhite-bg`}
        >
          {/* Sidebar space */}
          <motion.div
            initial={false}
            animate={{ width: sidebarWidth }}
            transition={{ duration: 0.4, type: "tween" }}
            className={`min-h-screen ${isCommunityPage ? "" : "bg-offwhite-bg"}`}
          >
            {/* Optional top bar */}
            {(isJobPage ||
              (isStartupPage && !path.includes("/admin")) ||
              isRecruiterHeaderPage) && (
              <div className="h-[57px] bg-white-100 border-b border-lightgray-200" />
            )}
          </motion.div>

          {/* Main content */}
          <div
            className={`overflow-x-hidden w-full bg-offwhite-bg pr-${
              isJobPage || isStartupPage || isRecruiterHeaderPage ? "0" : "8"
            } ${outletWidthClass}`}
          >
            <Routes>
              <Route path="/dashboard"  element={<AdminDashboard/>} />
              {/* <Route index element={<JobSeekerCard />} />
              <Route index element={<AdminDashboard/>} /> */}
              <Route path="user-management/job-seekers" element={<JobSeekerCard />} />
              <Route path="user-management/founders-recruiters" element={<CompanyCard/>} />
              <Route path="user-management/community-users" element={<CommunityUsersTable/>} />
              <Route path="user-management/community-users/user-profile" element={<ProfileView/>} />
              <Route path="job-management" element={<JobCard/>} />
              <Route path="job-management/applied-candidates" element={<AppliedCandidates/>} />
              <Route path="community-moderation" element={<CommunityList/>} />
              <Route path="community-moderation/company-profile" element={<CommmunityFeed/>} />
              {/* Add more admin routes here */}
            </Routes>
          </div>
        </div>
      </div>
    </Suspense>
  );
};

export default Dashboard;
