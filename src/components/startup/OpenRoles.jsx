import React, { useState } from "react";
import { IoBookmark } from "react-icons/io5";
import { IoBookmarkOutline } from "react-icons/io5";
import { BsThreeDotsVertical } from "react-icons/bs";
import { useNavigate, useParams } from "react-router";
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

  return (
    <div
      onClick={() => {
        setActiveTab("jobs");
        navigate(`/startups/${startupId}/jobs/${data.id}`);

      }}
      className="cursor-pointer border border-lightgray-100 bg-white hover:bg-lightgray-200 transition-all duration-300 rounded-[5px] py-4 px-4 flex justify-between items-center w-full"
    >
      <div className="flex gap-x-12  w-[75%]  items-center">
        <h2 className="w-[30%] text-base font-medium capitalize">{data.role}</h2>

        <div className="flex w-[45%] text-[12px] font-normal text-lightgray-text ">
          <span className="pr-4 border-r border-lightgray-200">
            {data.experience}
          </span>
          <span className="pl-4 pr-4 border-r border-lightgray-200 ">
            {`${data.minSalary} - ${data.maxSalary} LPA`}
          </span>
          <span className="pl-4">{data.location}</span>
        </div>
      </div>

      <div className="flex gap-x-6">
        <span
          className="cursor-pointer text-lg"
          onClick={() => setIsSaved(!isSaved)}
        >
          {isSaved ? <IoBookmark /> : <IoBookmarkOutline />}
        </span>
        <span className="cursor-pointer text-lg">
          <BsThreeDotsVertical />
        </span>
      </div>
    </div>
  );
};

export default OpenRoles;
