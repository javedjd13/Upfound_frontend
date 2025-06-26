import React, { useState } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { motion } from "framer-motion";
import { Outlet, useParams } from "react-router";
import { useSelector } from "react-redux";
import { useLocation } from "react-router";
import DeleteModal from "../modals/DeleteModal";

const Layout = () => {
  const location = useLocation();

  const path = location.pathname;
  const {startupId} = useParams();


  const [showDeleteModal, setShowDeleteModal] = useState(false);
  // console.log(path);

  //fetching for job pages
  const jobPages = location.pathname.includes("/jobs") && !location.pathname.includes("/startups"); ;
  const startupPages = location.pathname.includes("/startups")  ;

  const recruiterHeader =
    location.pathname.includes("/your-startup") ||
    location.pathname.includes("/dashboard");
  

  const { sidebarOpen } = useSelector((state) => state.handle);

  return (
    <div className="w-full ">
      {/* ------ Navbar & Sidebar ----- */}
      <Navbar setShowDeleteModal={setShowDeleteModal} />
      <Sidebar />
      {/* ----- main content ----- */}
      <div
        className={`flex mt-14 pt-4 
      ${
        path === "/community"
          ? "gap-x-2"
          : jobPages || startupPages || recruiterHeader
          ? "gap-x-0 "
          : "gap-x-10 "
      }
      ${
        jobPages || (startupPages && !startupId)
          ? "bg-offwhite-bg"
          : "bg-offwhite-bg"
      }
        `}
      >
        {/* ---- extra div for moving animation---- */}
        <motion.div
          initial={false}
          // animate={{ width: sidebarOpen ? 300 : 200 }}
          animate={{
            width: sidebarOpen
              ? jobPages
                ? 310
                : 300
              : path === "/community"
              ? 140
              : startupId
              ? 170
              : 240,
          }}
          transition={{ duration: 0.4, type: "tween" }}
          className={` min-h-screen 
           
            ${path === "/community" ? " " : "bg-offwhite-bg"}
        `}
        >
          {(jobPages || (startupPages && !startupId) || recruiterHeader) && (
            <div className="h-[57px] bg-white-100 border-b border-lightgray-200 "></div>
          )}
        </motion.div>

        {/* ------ outlet component ---- */}

        <div
          className={` overflow-x-hidden  w-full  bg-offwhite-bg  
            ${jobPages || startupPages || recruiterHeader ? "pr-0" : "pr-8"}

            ${
              sidebarOpen
                ? jobPages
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

      {showDeleteModal && (
        <DeleteModal setShowDeleteModal={setShowDeleteModal} />
      )}
    </div>
  );
};

export default Layout;


