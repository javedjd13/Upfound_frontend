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
      ${path === "/community" ? "gap-x-2" : "gap-x-10"}
        `}
      >
        {/* ---- extra div for moving animation---- */}
        <motion.div
          initial={false}
          // animate={{ width: sidebarOpen ? 300 : 200 }}
          animate={{
            width: sidebarOpen ? 300 : path === "/community" ? 140 : 240,
          }}
          transition={{ duration: 0.3, type: "tween" }}
          className={` min-h-screen bg-blue-400 w-[240px]
            ${
              path === "community" ? "140px" : "240px"
            }
        `}
        ></motion.div>

        {/* ------ outlet component ---- */}

        <div
          className={` overflow-x-hidden pr-8
        ${
          sidebarOpen
            ? "max-w-[calc(99vw-300px)] "
            : path === "/community"
            ? " max-w-[calc(99vw-140px)]"
            : "max-w-[calc(99vw-240px)]"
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
