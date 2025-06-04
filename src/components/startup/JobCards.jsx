import React from 'react'
import { BsDot } from "react-icons/bs";
import { dateFormatter } from '../../utils/dateFormatter';
import { useParams , useNavigate} from 'react-router';


const JobCards = ({jobData}) => {

    const navigate = useNavigate();
    const {startupId} = useParams();

  return (
    <div
     
      className="flex flex-col gap-y-3 pt-4 pb-10 px-4 border-b border-lightgray-200"
    >
      {/* -----  upper part --- */}

      <div className="flex flex-col gap-y-1">
        <div className="flex gap-x-8 justify-between items-center">
          <h2 className="text-lg font-semibold capitalize">{jobData.role}</h2>
          <span className="text-[13px] text-lightgray-icon font-medium">
            {" "}
            {dateFormatter(jobData.datePosted)}{" "}
          </span>
        </div>

        <div className="text-lightgray-icon text-sm font-normal flex gap-x-1">
          <span>{jobData.location}</span>

          <p className="flex items-center">
            <span className="text-2xl">
              <BsDot />
            </span>
            <span>{`${jobData.country} (${
              jobData.city.length > 1 ? "multiple cities" : jobData.city[0]
            })`}</span>
          </p>

          <p className="flex items-center">
            <span className="text-2xl">
              <BsDot />
            </span>
            <span>{`${jobData.minSalary}-${jobData.maxSalary} LPA + ${jobData.equity}`}</span>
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
            {jobData.jobDescription.length > 420
              ? jobData.jobDescription.substring(0, 420) + "..."
              : jobData.jobDescription}
          </p>
        </div>

        {/* ----- apply btn part ---- */}

        <div className="flex justify-end">
          <button
            onClick={() => {
              navigate(`/startups/${startupId}/jobs/${jobData.id}`);
            }}
            className="uppercase cta-btn py-2 px-6 text-base"
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  );
}

export default JobCards