import React, { useState } from "react";
import companyLogo from "../../assets/upfound-logo.svg";
import { IoBookmark } from "react-icons/io5";
import { IoBookmarkOutline } from "react-icons/io5";
import { BsThreeDotsVertical } from "react-icons/bs";
import { useNavigate } from "react-router";

const StartupJobCard = ({ data }) => {

  const navigate = useNavigate();
  const [saveStartup, setSaveStartup] = useState(true);

  const [openCompanyModal , setOpenCompanyModal] = useState(false);

  const year = 2024;

  return (
    <div className="h-[234px] py-4 px-4 rounded-[20px] border border-lightgray-100 flex flex-col gap-y-2 justify-between bg-white-100 ">
      {/* ----- top part ---- */}
      <div className="flex justify-between w-full ">
        {/* ----- left side ---- */}

        <div className="flex flex-col gap-y-4">
          {/* ---- profile details ---- */}

          <div className="flex gap-x-4  items-center">
            {/* ----- company logo ---- */}

            <div className="w-[72px] h-[72px] ">
              <img
                src={companyLogo}
                alt={data.company}
                className="w-full h-full aspect-square object-cover rounded-[3px]"
              />
            </div>

            {/* ----- company name and job name --- */}

            <div className="flex flex-col  text-black-100">
              <h1 className="text-[26px] font-medium ">{data.company}</h1>
              <h2 className="text-[22px] font-medium">{data.role}</h2>
              <h2 className="text-lg font-medium">{data.location}</h2>
            </div>
          </div>
        </div>

        {/* ----- menu options ----- */}

        <div className=" flex gap-x-4 cursor-pointer">
          <span
            onClick={() => setSaveStartup(!saveStartup)}
            className="text-2xl"
          >
            {saveStartup ? <IoBookmark /> : <IoBookmarkOutline />}
          </span>

          <span className="text-xl">
            <BsThreeDotsVertical />
          </span>
        </div>
      </div>

      {/* ---- middle part ----- */}

      <div className="flex flex-col text-lg font-medium text-lightgray-text">
        {/* here we write startup stage  */}
        <p>A growth stage start up!</p>

        {/* here we write the year of founded */}
        <p>{`Founded in ${year}`}</p>
      </div>

      {/* ----- bottom part ----- */}

      <div className="flex justify-between items-center text-lg">
        {/* here i have to write open positions in a starups  */}
        <p className="text-lightgray-text font-medium">
          Open Positions : <span>24</span>
        </p>

        <span
          className="font-bold text-orange-100 underline cursor-pointer"
          onClick={() => setOpenCompanyModal(true)}
        >
          Know More
        </span>
      </div>
    </div>
  );
};

export default StartupJobCard;
