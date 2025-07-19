import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router";
import { useLocation } from "react-router";
import { Outlet } from "react-router";

const YourJobContainer = () => {
  const { sidebarOpen } = useSelector((state) => state.handle);
  const location = useLocation();

  const quickLinks = [
    // {
    //   id: 1,
    //   title: "Saved Jobs",
    //   value: "saved-jobs",
    //   link: "/your-jobs/saved-jobs",
    // },
    {
      id: 2,
      title: "My Applications",
      value: "my-applications",
      link: "/your-jobs/my-applications",
    },
    // {
    //   id: 3,
    //   title: "My Interviews",
    //   value: "my-interviews",
    //   link: "/your-jobs/my-interviews",
    // },
    // {
    //   id: 4,
    //   title: "Job Alerts Settings",
    //   value: "job-alerts-settings",
    //   link: "/your-jobs/job-alerts-settings",
    // },
  ];

  const path = location.pathname.split("/")[2];

  return (
    <div
      className={` mt-6 bg-offwhite-bg py-12
    ${sidebarOpen ? "w-full" : "w-[88%]"}
    `}
    >
      <div className=" relative flex gap-x-4 justify-center">
        {/* ------ Quick Links ------    */}
        {/* <div className="w-[310px] border border-lightgray-200 rounded-[20px] flex flex-col bg-white-100 fixed">
          <h2 className="border-b border-lightgray-200 py-3 px-4 ">
            Quick Links
          </h2>

          <div className="flex flex-col gap-y-1 pl-4 py-2 pr-2">
            {quickLinks.map((link) => (
              <Link
                key={link.id}
                to={link.link}
                className={`py-4 px-2 border-l-4 hover:bg-lightgray-200  transition-all duration-300 rounded-r-[8px]
                ${
                  path === link.value
                    ? "border-orange-100 "
                    : "border-transparent "
                }
                    `}
              >
                {link.title}
              </Link>
            ))}
          </div>
        </div> */}

        {/* --- extra div for maintining the width of the main content --- */}
        {/* <div className="w-[310px]"></div> */}

        {/* ----- Main content  ----- */}

        <div
          className={`  flex flex-col gap-y-8 borer
          ${sidebarOpen ? "w-[800px] " : "w-[720px] "}

          `}
        >

          <div>
            <p className="text-[15px] font-medium border-b-3 border-orange-200 w-max">My Appliaction</p>
          </div>
          <div className="bg-white-100 rounded-[20px] py-6 px-4 container-shadow">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};

export default YourJobContainer;
