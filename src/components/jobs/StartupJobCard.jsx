import React, { useState } from "react";
import companyLogo from "../../assets/company.png";
import { IoBookmark, IoBookmarkOutline } from "react-icons/io5";
import { BsThreeDotsVertical } from "react-icons/bs";
import { useNavigate } from "react-router";
import { startupTypeOptions } from "../../data/jobs-data";

const StartupJobCard = ({ data }) => {
  const navigate = useNavigate();
  const [saveStartup, setSaveStartup] = useState(true);

  const companyType = startupTypeOptions.find(
    (option) => option.value === data?.companyType
  )?.label;

  return (
    <div className="min-h-[234px] py-4 px-4 rounded-[20px] border border-lightgray-100 flex flex-col gap-y-4 justify-between bg-white-100 max-w-[510px]">
      {/* ----- top part ---- */}
      <div className="flex justify-between w-full">
        {/* ----- left side ---- */}
        <div className="flex flex-col gap-y-4">
          {/* ---- profile details ---- */}
          <div className="flex gap-x-4 items-center">
            {/* ----- company logo ---- */}
            <div className="w-[60px] h-[60px] sm:w-[70px] sm:h-[70px] md:w-[80px] md:h-[80px] bg-lightgray-200 rounded-[6px]">
              <img
                src={data?.companyPic || companyLogo}
                alt={data?.name}
                className="w-full h-full aspect-square object-cover rounded-[6px]"
              />
            </div>

            {/* ----- company name and type --- */}
            <div className="flex flex-col text-black-100">
              <h1 className="text-lg sm:text-xl md:text-2xl font-medium">
                {data?.name}
              </h1>
              <h2 className="text-base sm:text-lg md:text-xl font-medium capitalize">
                {companyType ? companyType : data?.companyType}
              </h2>
              <h2 className="text-sm sm:text-base md:text-lg font-medium text-lightgray-text">
                {data?.location}
              </h2>
            </div>
          </div>
        </div>

        {/* ----- menu options ----- */}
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

      {/* ---- middle part ----- */}
      <div className="flex flex-col gap-y-1 text-sm sm:text-base md:text-lg font-medium text-lightgray-text">
        <p className="font-semibold">
          Company Stage:{" "}
          <span className="text-xs sm:text-sm md:text-base font-medium">
            {data?.stage}
          </span>
        </p>

        <p className="font-semibold">{`Founded in 2014`}</p>

        <p className="font-semibold">
          Open positions: <span>{data?.openPositions}</span>
        </p>

        <div className="flex flex-col gap-y-1">
          <p className="font-semibold">Company Overview</p>
          <p className="text-xs sm:text-sm md:text-base font-normal break-words">
            {data?.description?.length > 160
              ? data?.description.substring(0, 160)
              : data?.description}
          </p>
        </div>
      </div>

      {/* ----- bottom part ----- */}
      <div className="flex justify-end items-center text-sm sm:text-base md:text-lg">
        <span
          className="font-bold text-orange-100 underline cursor-pointer"
          onClick={() => navigate(`/startups/${data?.id}/overview`)}
        >
          Know More
        </span>
      </div>
    </div>
  );
};

export default StartupJobCard;
