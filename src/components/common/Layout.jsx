import React, { useState, useMemo } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { motion } from "framer-motion";
import { Outlet, useParams, useLocation } from "react-router";
import { useSelector } from "react-redux";
// import DeleteModal from "../modals/DeleteModal";
import SignoutModal from "../modals/SignoutModal";
import Loader from "./Loader";
import MobileBottomNav from "./MobileBottomNav";

const Layout = () => {
  const location = useLocation();
  const { startupId } = useParams();
  const { sidebarOpen } = useSelector((state) => state.handle);

  const [showSignoutModal, setShowSignoutModal] = useState(false);

  const path = location.pathname;

  // 👉 Define clear page type flags
  const isJobPage = path.includes("/jobs") && !path.includes("/startups");
  const isStartupPage = path.includes("/startups");
  const isRecruiterHeaderPage =
    path.includes("/your-startup") || path.includes("/dashboard");
  const isCommunityPage = path === "/community";
  const isProfilePage = path.includes("/profile");

  // 👉 Calculate sidebar width based on page and sidebar state
  const sidebarWidth = useMemo(() => {
    if (sidebarOpen) return isJobPage ? 310 : 200;
    if (isCommunityPage || isProfilePage) return 140;
    if (startupId) return 170;
    return 240;
  }, [sidebarOpen, isJobPage, isCommunityPage, isProfilePage, startupId]);
  // 👉 Calculate content width based on sidebar
  const outletWidthClass = `max-w-[calc(100vw-${sidebarWidth}px)]`;

  const hideNavbarRoutes = ["/login", "/register"];
  const shouldHideNavbar = hideNavbarRoutes.some((route) =>
    location.pathname.startsWith(route)
  );

  return (
    <div className="w-full">
      <Navbar setShowSignoutModal={setShowSignoutModal} />
      <Sidebar />

      <div className="flex flex-row mt-14 bg-offwhite-bg gap-x-2 sm:gap-x-4">
        {/* Sidebar only visible on sm+ screens */}
        <motion.div
          initial={false}
          animate={{ width: sidebarWidth }}
          transition={{ duration: 0.4, type: "tween" }}
          className={`min-h-screen ${
            isCommunityPage ? "" : "bg-offwhite-bg"
          } hidden sm:block`}
          style={{ width: sidebarWidth }}
        >
          {(isJobPage ||
            (isStartupPage && !startupId) ||
            isRecruiterHeaderPage) && (
            <div className="h-[57px] bg-white border-b border-lightgray-200" />
          )}
        </motion.div>

        {/* Main Content */}
        <div
          className={`w-full overflow-x-hidden bg-offwhite-bg px-4 max-xs:mb-16.5 sm:px-6 md:px-8 ${
            isJobPage || isStartupPage || isRecruiterHeaderPage ? "pr-0" : ""
          } sm:ml-[${sidebarWidth}px]`}
        >
          <Outlet />
          {!shouldHideNavbar && <MobileBottomNav />}
        </div>
      </div>

      {showSignoutModal && (
        <SignoutModal setShowSignoutModal={setShowSignoutModal} />
      )}
    </div>
  );
};

export default Layout;
