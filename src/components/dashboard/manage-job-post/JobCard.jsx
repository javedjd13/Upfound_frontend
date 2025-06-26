import React from "react";
import { GoDotFill } from "react-icons/go";
import { dateFormatter } from "../../../utils/dateFormatter";
import { useNavigate } from "react-router";

const JobCard = ({ jobData }) => {

    const navigate = useNavigate();

  return (
    <div className="border border-lightgray-200 rounded-[10px] py-4 px-4 flex flex-col gap-y-8 justify-between  text-lightgray-text-3">
      {/* ----- top part ---- */}

      <div className="flex flex-col gap-y-4">
        {/* ----- top 1 ---- */}
        <div className="flex justify-between">
          {/* ----- left side -- */}

          <div className="flex flex-col gap-y-1 capitalize">
            <h2 className="text-lg font-semibold text-black-100">
              {jobData.role}
            </h2>

            <div className="flex gap-x-2 items-center ">
              <span>{jobData.workMode}</span>
              <p className="flex items-center gap-x-1">
                <span className="text-[10px]">
                  <GoDotFill />
                </span>
                <span>{`${jobData.country}, ${jobData.city}`}</span>
              </p>

              <p className="flex items-center gap-x-1">
                <span className="text-[10px]">
                  <GoDotFill />
                </span>

                <span>
                  {`${jobData.minSalary} - ${jobData.maxSalary} + ${jobData.equity}`}
                </span>
              </p>
            </div>
          </div>

          {/* --- right side ---- */}

          <div className="flex gap-x-4 capitalize">
            {/* ----- status ---- */}

            <span
              className={`text-[15px] text-white-100 py-[2px] px-2 w-max h-max rounded-[16px]
                ${jobData.status === "active" ? "bg-green-600" : "bg-red-600"}
                `}
            >
              {jobData.status}
            </span>

            <span className="text-sm">{dateFormatter(jobData.datePosted)}</span>
          </div>
        </div>

        {/* ----- top 2 ---- */}
        <p>{`Department: ${jobData.department}`}</p>
      </div>

      {/* ---- bottom part ----- */}

      <div className="flex justify-between items-center">
        {/* ----- left side --- */}

        <div className="flex gap-x-10 font-normal">
          <span>
            {`Published on: ${jobData.datePosted
              .split("-")
              .reverse()
              .join("-")}`}
          </span>

          <span>{`Posted By: ${jobData.postedBy}`}</span>
        </div>

        {/* ---- right side ---- */}

        <div className="flex gap-x-6 text-black-100">
          <button
            onClick={() => navigate("/dashboard/candidate-database")}
            className="py-1 px-4 cta-btn font-semibold "
          >
            Find Talent
          </button>

          <button
            onClick={() => navigate(`/dashboard/manage-posted-jobs/${jobData.id}/responses`)}
            className="py-1 px-4 cta-btn font-semibold "
          >
            Check Responses
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobCard;
