import React from "react";
import { useState } from "react";
import company from "../../assets/company-2.png";
import { BsThreeDotsVertical } from "react-icons/bs";
import { IoBookmark } from "react-icons/io5";
import { IoBookmarkOutline } from "react-icons/io5";
import { IoCheckmark } from "react-icons/io5";
import { BsExclamationLg } from "react-icons/bs";
import { IoIosClose } from "react-icons/io";

const JobCards = ({ data, savedJob }) => {
  const [saveStartup, setSaveStartup] = useState(
    false
  );

  const handleSave = () => {
    setSaveStartup(!saveStartup);
    // Here add logic to save the job, e.g., API call
  };

  console.log("data of applied jobs : ", data);

  

  return (
    <div className="border-[0.5px] border-lightgray-100 rounded-[20px] bg-white-100 card-shadow w-full p-4 flex flex-col gap-y-4 min-h-[160px]">
      {/* ------ top part ------ */}

      <div className="flex gap-x-4 justify-between">
        {/* ----- left part ----- */}
        <div className="flex items-center gap-x-2">
          {/* ---- company logo --.-- */}

          <div className="w-[50px] h-[50px] rounded-[8px] overflow-hidden ">
            <img
              src={
                data?.companyId?.companyPic
                  ? data?.companyId?.companyPic
                  : company
              }
              alt={data?.companyId?.companyName}
              className="w-full h-full rounded-[8px] object-cover"
            />
          </div>

          {/* ---- company name  and role ---- */}

          <div className="flex flex-col gap-y-1 text-lightgray-text">
            <h2 className="text-lg font-bold ">
              {data?.companyId?.companyName}
            </h2>
            <p className="text-sm font-medium  flex gap-x-2">
              <span>{data?.jobId?.jobRole}</span>
              <span>|</span>
              <span>{data?.jobId?.workMode}</span>
            </p>
          </div>
        </div>

        {/* ---- right part  (status or saved job part }----- */}

        <div className="flex gap-x-4 items-center">
          {/* ---- status btn or saved icon --- */}
          {savedJob ? (
            <span
              onClick={handleSave}
              className="text-2xl curosor-pointer text-lightgray-text"
            >
              {saveStartup ? <IoBookmark /> : <IoBookmarkOutline />}
            </span>
          ) : (
            <div className="">
              <button
                className={`text-sm text-white-100 font-medium flex items-center py-2 px-4 rounded-[8px]
                ${
                  data?.jobId?.jobStatus?.toLowerCase() === "review"
                    ? "bg-orange-200 "
                    : data?.jobId?.jobStatus?.toLowerCase() === "shortlist"
                    ? "bg-green-600 "
                    : "bg-red-600 "
                }

                `}
              >
                <span>
                  {data?.jobId?.jobStatus?.toLowerCase() === "review"
                    ? "Applied"
                    : data?.jobId?.jobStatus}
                </span>
                <span className=" text-xl">
                  {data?.jobId?.jobStatus?.toLowerCase() === "review" ? (
                    <span> </span>
                  ) : data?.jobId?.jobStatus?.toLowerCase() === "review" ? (
                    <BsExclamationLg />
                  ) : (
                    <IoIosClose />
                  )}
                </span>
              </button>
            </div>
          )}

          {/* ---- menu dots ---- */}

          {/* here we add menu options (function) for the job card  */}
          {/* <span>
            <BsThreeDotsVertical className="text-2xl text-lightgray-text cursor-pointer" />
          </span> */}
        </div>
      </div>

      {/* ---- bottom part ---- */}

      <div className="text-[13px] text-lightgray-text font-medium">
        {data?.jobId?.jobDescription?.length > 250
          ? data?.jobId?.jobDescription?.slice(0, 250) + "..."
          : data?.jobId?.jobDescription}
      </div>
    </div>
  );
};

export default JobCards;
