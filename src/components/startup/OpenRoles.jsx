import React, { useState } from "react";
import { IoBookmark } from "react-icons/io5";
import { IoBookmarkOutline } from "react-icons/io5";
import { BsThreeDotsVertical } from "react-icons/bs";
import { useNavigate, useParams } from "react-router";
import { formatExperience } from "../../utils/formatExperience";
// import { nav } from "framer-motion/client";
// import { useDispatch } from "react-redux";
// import { setApplyJob , setCompanyData } from "../../redux/slices/startupSlice";

const OpenRoles = ({ 
  data, 
  setActiveTab,
  
  }) => {

 const navigate = useNavigate();
  const [isSaved, setIsSaved] = useState(false);
  const {startupId} = useParams();
   const [saveStartup, setSaveStartup] = useState(false);
 
  // console.log("data: ", data)

  return (
    <div
      onClick={() => {
        setActiveTab("jobs");
        navigate(`/startups/${startupId}/jobs/${data?._id}`);
      }}
      className="cursor-pointer border border-lightgray-200 bg-white hover:bg-lightgray-200 transition-all duration-300 rounded-[5px] py-3 px-4 flex justify-between items-center w-full"
    >
      <div className="flex gap-x-12 w-full  items-center">
        <h2 className="w-[40%] text-base font-medium capitalize overflow-hidden">
          {data?.jobRole}
        </h2>

        <div className="flex w-full text-[12px] font-normal text-lightgray-text ">
          <span className="pr-4 border-r border-lightgray-200">
            Exp - {formatExperience(data?.workExperience)}
          </span>
          <span className="pl-4 pr-4 border-r border-lightgray-200 ">
            {data?.salaryFrom === 0 && data?.salaryTo === 0
              ? "No Salary"
              : `${data?.salaryFrom} - ${data?.salaryTo} /month`}
          </span>
          <span className="pl-4">{data?.workMode}</span>
        </div>
      </div>

       <div className="flex gap-x-4 cursor-pointer">
                <span
                  onClick={() => setSaveStartup(!saveStartup)}
                  className="text-lg sm:text-xl md:text-2xl text-[#565252]"
                >
                  {saveStartup ? <IoBookmark /> : <IoBookmarkOutline />}
                </span>
      
                <span className="text-base sm:text-lg md:text-xl text-[#565252]">
                  <BsThreeDotsVertical />
                </span>
              </div>
    </div>
  );
};

export default OpenRoles;
