import React, { useState } from "react";
import companyLogo from "../../assets/company.png";
import { dateFormatter } from "../../utils/dateFormatter";
import { useNavigate } from "react-router";
import { formatExperience } from "../../utils/formatExperience";
import CompleteProfile from "../modals/CompleteProfile";
import { useGetJobseekerProfileQuery } from "../../redux/apis/profileApi";

const SingleJobCard = ({ data }) => {
  const navigate = useNavigate();
  const [completeProfile, setCompleteProfile] = useState(false);

  const { data: jobseekerProfile } = useGetJobseekerProfileQuery();
  const profileData = jobseekerProfile?.data;
  const companyDetails = data?.companyId;

  return (
    <div className="border border-lightgray-100 rounded-[20px] bg-white-100 py-4 px-4 flex flex-col gap-y-6 justify-between font-urbanist max-w-[510px] ">
      {/* ------ upper part ----- */}
      <div className="flex justify-between  w-full ">
        <div className="flex flex-col gap-y-4 w-full">
          {/* ---- profile details and posted date---- */}
          <div className="flex justify-between w-full flex-wrap gap-y-4">
            <div className="flex gap-x-4 items-center">
              {/* ----- company logo ---- */}
              <div className="relative w-[60px] h-[60px] sm:w-[70px] sm:h-[70px] md:w-[80px] md:h-[80px] rounded-[6px] overflow-hidden flex items-center justify-center">
  {/* Blurred background */}
  <img
    src={
      companyDetails?.companyPic
        ? companyDetails?.companyPic
        : companyLogo
    }
    alt={companyDetails?.companyName}
    className="absolute inset-0 w-full h-full object-cover blur-sm scale-110"
  />

  {/* Foreground image (centered) */}
  <img
    src={
      companyDetails?.companyPic
        ? companyDetails?.companyPic
        : companyLogo
    }
    alt={companyDetails?.companyName}
    className="relative z-10 max-w-full max-h-full object-contain"
  />
</div>


              {/* ----- company name and job name --- */}
              <div className="flex flex-col text-black capitalize">
                <h1 className="text-lg sm:text-xl md:text-2xl font-medium">
                  {companyDetails?.companyName}
                </h1>
                <h2 className="text-base sm:text-lg md:text-xl font-medium">
                  {data?.jobRole}
                </h2>
                <p className="text-sm sm:text-base md:text-lg text-[#464646] font-medium">
                  {`${data?.city}, ${data?.country}`}
                </p>
              </div>
            </div>

            {/* ----- date posted ----- */}
            <div className="text-xs sm:text-sm text-lightgray-100">
              {dateFormatter(data?.createdAt)}
            </div>
          </div>

          {/* ------ basic details row ----- */}
          <div className="flex flex-wrap gap-y-2 text-[#464646] font-medium text-xs sm:text-sm">
            <p className="pr-2 sm:pr-4 border-r border-b-lightgray-200">
              {`${formatExperience(data?.workExperience)}`}
            </p>
            <p className="px-2 border-r border-b-lightgray-200">
              {data?.salaryFrom === 0 && data?.salaryTo === 0 ? (
                <span>No Salary</span>
              ) : (
                <span>{`${data?.salaryFrom} - ${data?.salaryTo} /month`}</span>
              )}
            </p>
            <p className="px-2 border-r border-b-lightgray-200">
              {data?.equityFrom === 0 && data?.equityTo === 0 ? (
                <span>No Equity</span>
              ) : (
                <span>{`${data?.equityFrom}% - ${data?.equityTo}%`}</span>
              )}
            </p>
            <p className="px-2 border-r border-b-lightgray-200">
              {data?.workMode}
            </p>
            <p className="pl-2 capitalize">{data?.typeOfPosition}</p>
          </div>
        </div>
      </div>

      {/* ----- job summary ----- */}
      <div className="flex flex-col text-sm sm:text-base md:text-lg overflow-hidden text-[#464646] leading-snug font-urbanist">
        <p className="font-semibold text-lightgray-text">Job Summary:</p>
        <p className="font-normal text-lightgray-text">
          {data?.jobDescription?.length > 180
            ? data?.jobDescription?.substring(0, 180) + "..."
            : data?.jobDescription}
        </p>
      </div>

      {/* ------ bottom part ------ */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-y-4 text-sm sm:text-base md:text-lg">
        {profileData?.bio &&
        profileData?.documentUrl &&
        profileData?.activelyLooking &&
        profileData?.nextJobGoals ? (
          <p className="text-lightgray-text">
            <span className="font-bold text-green-500">70%</span> AI Fit Score
          </p>
        ) : (
          <button
            onClick={() => setCompleteProfile(true)}
            className="px-3 py-2 sm:px-4 sm:py-2 bg-orange-200 text-white-100 text-xs sm:text-base font-semibold rounded-2xl hover:scale-105 transition duration-300"
          >
            Check your AI fit score
          </button>
        )}

        <span
          className="font-bold text-orange-100 underline cursor-pointer text-sm sm:text-base md:text-lg"
          onClick={() =>
            navigate(`/startups/${companyDetails?._id}/jobs/${data?._id}`)
          }
        >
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
