import React, { useState } from "react";
import { useSelector } from "react-redux";
import StartupForm from "./StartupForm";
import { Outlet } from "react-router";
import { setCompanyProfile } from "../../redux/slices/profileSlice";
import { useDispatch } from "react-redux";

const YourStartup = () => {
  const { sidebarOpen } = useSelector((state) => state.handle);
  const [saveDetails, setSaveDetails] = useState(true);

  return (
    <div className="w-full h-full ">
      <div
        className={`flex pl-34 pr-24 gap-x-14  border-b border-lightgray-200 bg-white-100  justify-end text-base font-bold
            ${saveDetails ? "pt-[14px] pb-[4px]" : "pt-14"}
            `}
      >
        {/* --- btn grp ---- */}
        {saveDetails && (
          <div className="flex gap-x-6">
            <button className="py-[6px] px-4 border-[1.3px] border-black-100 rounded-[5px] text-black-100 hover:bg-black-100 hover:text-white-100 transition-all duration-300 ">
              Share
            </button>

            <button className="py-[6px] px-4 border-[1.3px] border-black-100 rounded-[5px] text-black-100 hover:bg-black-100 hover:text-white-100 transition-all duration-300 ">
              Edit
            </button>

            <button className="py-[6px] px-4 border-[1.3px] border-black-100 rounded-[5px] text-black-100 hover:bg-black-100 hover:text-white-100 transition-all duration-300 ">
              Delete
            </button>
          </div>
        )}
      </div>

      {/* ----- container ----- */}

      <div
        className={` pt-4 
      ${sidebarOpen ? "w-[96%] pl-16" : "w-[88%] "}
              `}
      >
        <Outlet />
      </div>
    </div>
  );
};

export default YourStartup;
