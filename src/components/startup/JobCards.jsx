import React from "react";
import { BsDot } from "react-icons/bs";
import { dateFormatter } from "../../utils/dateFormatter";
import { useParams, useNavigate } from "react-router";
import { formatExperience } from "../../utils/formatExperience";

const JobCards = ({ jobData }) => {
  const navigate = useNavigate();
  const { startupId } = useParams();

  // console.log("jobData: ", jobData);

  return (
    <div className="flex flex-col gap-y-3 pt-4 pb-10 px-4 border-b border-lightgray-200">
      {/* -----  upper part --- */}

      <div className="flex flex-col gap-y-1">
        <div className="flex gap-x-8 justify-between items-center">
          <h2 className="text-lg font-semibold capitalize">
            {jobData?.jobRole || "UI UX"}
          </h2>
          <span className="text-[13px] text-lightgray-icon font-medium">
            {" "}
            {dateFormatter(jobData?.createdAt)}{" "}
          </span>
        </div>

        <div className="text-lightgray-text text-base font-medium flex gap-x-1">
          <p className="flex items-center">
            <span>Exp- {formatExperience(jobData?.workExperience)}</span>
          </p>

          <p className="flex items-center gap-x-2">
            <span className="h-[60%] w-[1px] bg-lightgray-text-2"></span>
            {jobData?.salaryFrom && jobData?.salaryTo ? (
              <span>{`${jobData?.salaryFrom}-${jobData.salaryTo} /month `}</span>
            ) : (
              <span>No Salary</span>
            )}
            +
            {jobData?.equityFrom && jobData?.equityTo ? (
              <span>{`${jobData?.equityFrom}% - ${jobData?.equityTo}%  `}</span>
            ) : (
              <span>No Equity</span>
            )}
          </p>

          <p className="flex items-center">
            <span className="h-[60%] w-[1px] bg-lightgray-text-2 "></span>

            <span className="pl-2">{jobData?.workMode}</span>
          </p>

          <p className="flex items-center">
            <span className="h-[60%] w-[1px] bg-lightgray-text-2"></span>

            <span className="pl-2">{jobData?.typeOfPosition}</span>
          </p>
        </div>
      </div>

      {/* ---- lower part ---- */}

      <div className="flex flex-col gap-y-2">
        {/* ----- decs part --- */}
        <div className="flex text-lightgray-text ">
          <span className="text-3xl">
            <BsDot />
          </span>

          <p className="text-[15px] text-lightgray-text">
            {jobData.jobDescription.length > 400
              ? jobData?.jobDescription.substring(0, 420) + "..."
              : jobData?.jobDescription}
          </p>
        </div>

        {/* ----- apply btn part ---- */}

        <div className="flex justify-end">
          <button
            onClick={() => {
              navigate(`/startups/${startupId}/jobs/${jobData?._id}`);
            }}
            className="uppercase cta-btn py-2 px-6 text-base"
          >
            Show Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobCards;
