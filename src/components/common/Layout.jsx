import React, { useState, useMemo } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { motion } from "framer-motion";
import { Outlet, useParams, useLocation } from "react-router";
import { useSelector } from "react-redux";
// import DeleteModal from "../modals/DeleteModal";
import SignoutModal from "../modals/SignoutModal";
import Loader from "./Loader";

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
    if (sidebarOpen) return isJobPage ? 310 : 300;
    if (isCommunityPage || isProfilePage) return 140;
    if (startupId) return 170;
    return 240;
  }, [sidebarOpen, isJobPage, isCommunityPage, isProfilePage, startupId]);

  // 👉 Calculate content width based on sidebar
  const outletWidthClass = `max-w-[calc(100vw-${sidebarWidth}px)]`;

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
          className={`w-full max-w-full overflow-x-hidden bg-offwhite-bg px-4 sm:px-6 md:px-8 ${
            isJobPage || isStartupPage || isRecruiterHeaderPage ? "pr-0" : ""
          } sm:ml-[${sidebarWidth}px]`}
        >
          <div className="w-full overflow-x-auto">
            <Outlet />
          </div>
        </div>
      </div>

      {showSignoutModal && (
        <SignoutModal setShowSignoutModal={setShowSignoutModal} />
      )}
    </div>

    // <div className="w-full">
    //   {/*  Top Navbar and Sidebar */}
    //   <Navbar setShowSignoutModal={setShowSignoutModal} />
    //   <Sidebar />

    //   {/*  Main layout container */}
    //   <div className="flex flex-row mt-14 bg-offwhite-bg gap-x-2 sm:gap-x-4">
    //     {/* <div
    //     className={`flex mt-14 pt-4  gap-x-${
    //       isCommunityPage
    //         ? "2"
    //         : isJobPage || isStartupPage || isRecruiterHeaderPage
    //         ? "0"
    //         : "10"
    //     } bg-offwhite-bg`}
    //   > */}
    //     {/* Animated left sidebar space */}
    //     {/* <motion.div
    //       initial={false}
    //       animate={{ width: sidebarWidth }}
    //       transition={{ duration: 0.4, type: "tween" }}
    //       className={`min-h-screen  ${
    //         isCommunityPage ? "" : "bg-offwhite-bg "
    //       }hidden sm:block`}
    //       style={{ width: sidebarWidth }} // ✅ Dynamic width directly
    //     > */}
    //     {/*  Optional top bar on specific pages */}
    //     {/* {(isJobPage ||
    //         (isStartupPage && !startupId) ||
    //         isRecruiterHeaderPage) && (
    //         <div className="h-[57px] bg-white-100 border-b border-lightgray-200" />
    //       )}
    //     </motion.div> */}
    //     <motion.div
    //       initial={false}
    //       animate={{ width: sidebarWidth }}
    //       transition={{ duration: 0.4, type: "tween" }}
    //       className={`min-h-screen ${
    //         isCommunityPage ? "" : "bg-offwhite-bg"
    //       } hidden sm:block fixed sm:relative z-40`}
    //       style={{ width: sidebarWidth }}
    //     >
    //       {/* Optional top bar */}
    //       {(isJobPage ||
    //         (isStartupPage && !startupId) ||
    //         isRecruiterHeaderPage) && (
    //         <div className="h-[57px] bg-white-100 border-b border-lightgray-200" />
    //       )}
    //     </motion.div>

    //     {/*  Main outlet content */}
    //     {/* <div
    //       className={`overflow-x-hidden w-full bg-offwhite-bg  pr-${
    //         isJobPage || isStartupPage || isRecruiterHeaderPage ? "0" : "8"
    //       } ${outletWidthClass}`}
    //     >
    //       <Outlet />
    //     </div> */}
    //     <div
    //       className={`w-full overflow-x-hidden bg-offwhite-bg px-4 sm:px-6 md:px-8 ${
    //         isJobPage || isStartupPage || isRecruiterHeaderPage ? "pr-0" : ""
    //       }`}
    //       style={{
    //         maxWidth:
    //           window.innerWidth >= 640
    //             ? `calc(100vw - ${sidebarWidth}px)`
    //             : "100vw",
    //       }}
    //     >
    //       <Outlet />
    //     </div>
    //   </div>

    //   {/*  Signout Modal  */}
    //   {showSignoutModal && (
    //     <SignoutModal setShowSignoutModal={setShowSignoutModal} />
    //   )}
    // </div>
  );
};

export default Layout;
