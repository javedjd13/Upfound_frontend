import React from "react";
import { useState } from "react";
import companyLogo from "../../assets/company.png";
import { dateFormatter } from "../../utils/dateFormatter";
import { useNavigate } from "react-router";
import { formatExperience } from "../../utils/formatExperience";
import CompleteProfile from "../modals/CompleteProfile";
import { useGetJobseekerProfileQuery } from "../../redux/apis/profileApi";

const SingleJobCard = ({ data }) => {
  const navigate = useNavigate();
  const [completeProfile, setCompleteProfile] = useState(false);

  // console.log("data in single job card : ", data);

  const { data: jobseekerProfile } = useGetJobseekerProfileQuery();

  const profileData = jobseekerProfile?.data;

  const companyDetails = data?.companyId;

  return (
    <div className="border border-lightgray-100 rounded-[20px] bg-white-100 py-4 px-4 flex flex-col gap-y-6 justify-between font-urbanist">
      {/* ------ upper part ----- */}

      <div className="flex justify-between w-full ">
        {/* --- uppper side ---- */}

        <div className="flex flex-col gap-y-4 w-full">
          {/* ---- profile details and posted date---- */}

          <div className="flex justify-between  w-full">
            <div className="flex gap-x-4  items-center ">
              {/* ----- company logo ---- */}

              <div className="w-[80px] h-[80px] bg-lightgray-200 rounded-[6px]">
                <img
                  src={
                    companyDetails?.companyPic
                      ? companyDetails?.companyPic
                      : companyLogo
                  }
                  alt={companyDetails?.companyName}
                  className="w-full h-full aspect-square object-cover rounded-[6px]"
                />
              </div>

              {/* ----- company name and job name --- */}

              <div className="flex flex-col  text-black-100 capitalize">
                <h1 className="text-[26px] font-medium ">
                  {companyDetails?.companyName}
                </h1>
                <h2 className="text-xl font-medium ">{data?.jobRole}</h2>

                {/* //Here we have to mention city and country  */}
                <p className="text-lg font-medium">{`${data?.city}, ${data?.country}`}</p>
              </div>
            </div>

            {/* ----- date posted ----- */}

            <div className="text-sm text-lightgray-100 ">
              {dateFormatter(data?.createdAt)}
            </div>
          </div>

          {/* ------ lower side &&  basic details 1 ----- */}

          <div className="flex flex-col gap-y-2 text-lightgray-text font-medium text-sm ">
            <div className="flex ">
              <p className="border-r border-b-lightgray-200 pr-4">
                <span className="font-bold">Exp - </span>
                {` ${formatExperience(data?.workExperience)}`}
              </p>
              <p className="pl-2 pr-2 border-r border-b-lightgray-200">
                <span className="font-bold">Salary: </span>
                {data?.salaryFrom === 0 && data?.salaryTo === 0 ? (
                  <span>No Salary</span>
                ) : (
                  <span>{` ${data?.salaryFrom} - ${data?.salaryTo} /month`}</span>
                )}
              </p>

              <p className="pl-2 pr-2  border-b-lightgray-200">
                <span className="font-bold">Equity: </span>
                {data?.equityFrom === 0 && data?.equityTo === 0 ? (
                  <span> No Equity</span>
                ) : (
                  <span>{` ${data?.equityFrom}% - ${data?.equityTo}%`}</span>
                )}
              </p>
            </div>

            <div className="flex">
              <p className=" pr-2 border-r border-b-lightgray-200">
                <span className="font-bold">Work Mode - </span> {data?.workMode}
              </p>

              <p className="pl-2   border-b-lightgray-200 capitalize">
                <span className="font-bold">Work Type - </span>
                {data?.typeOfPosition}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ----- middle part ----- */}
      <div className="flex flex-col text-lg text-lightgray-text overflow-hidden">
        <div className="flex flex-col text-lightgray-text">
          <p className="font-semibold">Job Summary:</p>
          <p className="font-normal">
            {/* //here we change summary to description when backend connected */}
            {data?.jobDescription?.length > 180
              ? data?.jobDescription?.substring(0, 180) + "..."
              : data?.jobDescription}
          </p>
        </div>
      </div>

      {/* ------ bottom part ------ */}

      <div className="flex justify-between text-lg  items-center ">
        {/* <p className="text-lightgray-text">
          <span className="font-bold text-green-500">70%</span> AI Fit Score
        </p> */}

        {/* {!profile && (
          <button
            onClick={() => setCompleteProfile(true)}
            className="px-4 py-2 bg-orange-200 text-white-100 text-base flex justify-center items-center font-semibold rounded-2xl hover:scale-105 transition-200 duration-300"
          >
            Check your AI fit score
          </button>
        )} */}

        {profileData?.bio &&
        profileData?.documentUrl &&
        profileData?.activelyLooking &&
        profileData?.nextJobGoals ? (
          <p className="text-lightgray-text">
            {/* Here we write AI fit score */}
            <span className="font-bold text-green-500">70%</span> AI Fit Score
          </p>
        ) : (
          <button
            onClick={() => setCompleteProfile(true)}
            className="px-4 py-2 bg-orange-200 text-white-100 text-base flex justify-center items-center font-semibold rounded-2xl hover:scale-105 transition-200 duration-300">
            Check your AI fit score
          </button>
        )}

        <span
          className="font-bold text-orange-100 underline cursor-pointer"
          onClick={() =>
            navigate(`/startups/${companyDetails?._id}/jobs/${data?._id}`)
          }>
          View Details
        </span>
      </div>

      {completeProfile && (
        <CompleteProfile setCompleteProfile={setCompleteProfile} />
      )}
    </div>
  );
};

export default SingleJobCard;
