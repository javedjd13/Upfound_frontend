import React, { useState } from "react";
import companyLogo from "../../assets/company.png";
// import { IoBookmark } from "react-icons/io5";
// import { IoBookmarkOutline } from "react-icons/io5";
import { BsThreeDotsVertical } from "react-icons/bs";
import { useNavigate } from "react-router";
import { startupTypeOptions } from "../../data/jobs-data";

const StartupJobCard = ({ data }) => {
  const navigate = useNavigate();
  // const [saveStartup, setSaveStartup] = useState(true);

  // console.log("Startup k data : ", data);

  // const year = 2024;

  const companyType = startupTypeOptions.find(
    (option) => option.value === data?.companyType
  )?.label;



  return (
    <div className="min-h-[234px] py-4 px-4 rounded-[20px] border border-lightgray-100 flex flex-col gap-y-4 justify-between bg-white-100 ">
      {/* ----- top part ---- */}
      <div className="flex justify-between w-full ">
        {/* ----- left side ---- */}

        <div className="flex flex-col gap-y-4">
          {/* ---- profile details ---- */}

          <div className="flex gap-x-4  items-center">
            {/* ----- company logo ---- */}

            <div className="w-[80px] h-[80px] bg-lightgray-200 rounded-[6px]">
              <img
                src={data?.companyPic || companyLogo}
                alt={data?.name}
                className="w-full h-full aspect-square object-cover rounded-[6px]"
              />
            </div>

            {/* ----- company name and job name --- */}

            <div className="flex flex-col  text-black-100">
              <h1 className="text-[26px] font-medium ">{data?.name}</h1>
              <h2 className="text-xl font-medium capitalize">{companyType ? companyType : data?.companyType}</h2>
              {/* <h2 className="text-base font-medium text-lightgray-text">{`${data.city}, ${data.country}`}</h2> */}
              <h2 className="text-lg font-medium text-lightgray-text">
                {data?.location}
              </h2>
            </div>
          </div>
        </div>

        {/* ----- menu options ----- */}

        {/* <div className=" flex gap-x-4 cursor-pointer"> */}
          {/* <span
            onClick={() => setSaveStartup(!saveStartup)}
            className="text-2xl"
          >
            {saveStartup ? <IoBookmark /> : <IoBookmarkOutline />}
          </span> */}

          {/* <span className="text-xl">
            <BsThreeDotsVertical />
          </span> */}
        {/* </div> */}
      </div>

      {/* ---- middle part ----- */}

      <div className="flex flex-col gap-y-2 text-lg font-medium text-lightgray-text">
        {/* here we write startup stage  */}
        <p className=" font-semibold">
          Company Stage :{" "}
          <span className="text-sm font-medium">{data?.stage}</span>
        </p>

        {/* //here we have to add founded year */}
        {/* <p className=" font-semibold">{`Founded in 2014`}</p> */}

        <p className=" font-semibold">
          Open positions : <span>{data?.openPositions}</span>
        </p>

        <div className="flex flex-col gap-y-1">
          <p className="font-semibold ">Company Overview</p>
          <p className="text-sm font-normal">
            {data?.description?.length > 160
              ? data?.description.substring(0, 160)
              : data?.description}
          </p>
        </div>
      </div>

      {/* ----- bottom part ----- */}

      <div className="flex justify-end items-center text-lg">
        <span
          className="font-bold text-orange-100 underline cursor-pointer"
          onClick={()=> navigate(`/startups/${data?.id}/overview`)}
          // onClick={() => navigate(`/startups/${data.id}/overview`)}
        >
          Know More
        </span>
      </div>
    </div>
  );
};

export default StartupJobCard;
