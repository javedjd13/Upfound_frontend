import React from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { motion } from "framer-motion";
import { Outlet } from "react-router";
import { useSelector } from "react-redux";
import { useLocation } from "react-router";

const Layout = () => {
  const location = useLocation();

  const path = location.pathname;
  // console.log(path);

  const { sidebarOpen } = useSelector((state) => state.handle);

  return (
    <div className="w-full">
      {/* ------ Navbar & Sidebar ----- */}
      <Navbar />
      <Sidebar />
      {/* ----- main content ----- */}
      <div
        className={`flex mt-21 
      ${
        path === "/community"
          ? "gap-x-2"
          : path === "/jobs"
          ? "gap-x-0 bg-white-100"
          : "gap-x-10 bg-offwhite-bg"
      }
      ${path === "/jobs" ? "bg-white-100" : "bg-offwhite-bg"}
        `}
      >
        {/* ---- extra div for moving animation---- */}
        <motion.div
          initial={false}
          // animate={{ width: sidebarOpen ? 300 : 200 }}
          animate={{
            width: sidebarOpen
              ? path === "/jobs"
                ? 310
                : 300
              : path === "/community"
              ? 140
              : 240,
          }}
          transition={{ duration: 0.4, type: "tween" }}
          className={` min-h-screen 
           
            ${path === "/community" ? " " : "bg-offwhite-bg"}
        `}
        >
          {path === "/jobs" && (
            <div className="h-[58px] bg-white-100 border-b border-lightgray-200"></div>
          )}
        </motion.div>

        {/* ------ outlet component ---- */}

        <div
          className={` overflow-x-hidden  w-full
            ${path === "/jobs" ? "pr-0" : "pr-8"}

            ${
              sidebarOpen
                ? path === "/jobs"
                  ? "max-w-[calc(100vw-310px)]"
                  : "max-w-[calc(100vw-300px)]"
                : path === "/community"
                  ? " max-w-[calc(100vw-140px)]"
                  : "max-w-[calc(100vw-240px)]"
            }
 
          `}
        >
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Layout;


