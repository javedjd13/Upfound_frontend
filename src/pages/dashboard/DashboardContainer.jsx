import React from 'react'
import { useState } from 'react';
import { useNavigate } from "react-router";
import { useLocation } from 'react-router';
import { Outlet } from "react-router";
import { useSelector } from 'react-redux';

const DashboardContainer = () => {


  const location = useLocation();
  const navigate = useNavigate();
  const currentTab = location.pathname.split("/").pop();
  const [selectedTab, setSelectedTab] = useState(currentTab || "your-profile");
  const { sidebarOpen } = useSelector((state) => state.handle);

  const category = [
    {
      title: "Your Profile",
      value: "your-profile",
      path: "/dashboard/your-profile",
    },
    {
      title: "Team Details",
      value: "team-details",
      path: "/dashboard/team-details",
    },
    {
      title: "Manage Posted Jobs",
      value: "manage-posted-jobs",
      path: "/dashboard/manage-posted-jobs",
    },
    {
      title: "Post Jobs",
      value: "post-jobs",
      path: "/dashboard/post-jobs",
    },
    {
      title: "Candidate Database",
      value: "candidate-database",
      path: "/dashboard/candidate-database",
    },
  ];

  console.log("selectedTab: " , selectedTab)


  return (
    <div
      className={`w-full h-full  bg-offwhite-bg pb-12 border 
        ${sidebarOpen ? "" : ""}
      `}
    >
     
      {/* --------- tabs ------ */}

      <div className=" flex pl-34 gap-x-14 pt-6  border border-lightgray-200 bg-white-100 text-lg font-medium text-lightgray-text ">
        {category.map((item, idx) => (
          <button
            key={idx}
            onClick={() => {
              setSelectedTab(item.value);
          
              navigate(item.path);
            }}
            className={` border-b-4
                       ${
                         item.value === selectedTab
                           ? "border-orange-100"
                           : "border-white"
                       }
                      `}
          >
            {item.title}
          </button>
        ))}
      </div>



      {/* ------- all filtered jobs ------ */}

      <div className="w-full ">
        <Outlet />
      </div>
    </div>
  );
}

export default DashboardContainer