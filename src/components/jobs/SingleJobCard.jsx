import React from 'react'
import companyLogo from '../../assets/company.png'
import { dateFormatter } from '../../utils/dateFormatter';
import { useNavigate } from 'react-router';




const SingleJobCard = ({data , startupData}) => {

const navigate = useNavigate();
const startupDataBasedOnJob = startupData.filter((startup) =>
  startup.jobs.some((job) => job.id === data.id)
)[0];

// console.log("Filtered Startup Data:", startupDataBasedOnJob);


  return (
    <div className="border border-lightgray-100 rounded-[20px] bg-white-100 py-4 px-4 flex flex-col justify-between gap-y-4 h-[380px]">
      {/* ------ upper part ----- */}

      <div className="flex justify-between w-full ">
        {/* ----- left side ---- */}

        <div className="flex flex-col gap-y-4">
          {/* ---- profile details ---- */}

          <div className="flex gap-x-4  items-center">
            {/* ----- company logo ---- */}

            <div className="w-[80px] h-[80px] ">
              <img
                src={companyLogo}
                alt={data.companyName}
                className="w-full h-full aspect-square object-cover rounded-[3px]"
              />
            </div>

            {/* ----- company name and job name --- */}

            <div className="flex flex-col  text-black-100 capitalize">
              <h1 className="text-[26px] font-semibold ">
                {startupDataBasedOnJob.companyName}
              </h1>
              <h2 className="text-xl font-medium ">{data.role}</h2>

              {/* //Here we have to mention city and country  */}
              <p className="text-lg font-medium">Mumbai , India</p>
            </div>
          </div>

          {/* ------ basic details 1 ----- */}

          <div className="flex text-lightgray-text font-medium text-lg">
            <p className="border-r border-b-lightgray-200 pr-4">
              {data.experience}
            </p>
            <p className="pl-2 pr-4 border-r border-b-lightgray-200">
              {`${data.minSalary} - ${data.maxSalary} LPA`}
            </p>

            <p className="pl-2 pr-4 border-r border-b-lightgray-200">
             {data.location}
            </p>

            <p className="pl-2   border-b-lightgray-200 capitalize">
              {data.employmentType}
            </p>
          </div>
        </div>

        {/* ----- date posted ----- */}

        <div className="text-sm text-lightgray-100">
          {dateFormatter(data.datePosted)}
        </div>
      </div>

      {/* ----- middle part ----- */}
      <div className="flex flex-col gap-y-2 text-lg text-lightgray-text ">
        <p className="flex gap-x-2">
          <span className="font-bold">Qualificatiions:</span>
          <span className="font-normal">{data.qualifications.join(", ")}</span>
        </p>

        <p className="flex flex-col text-lightgray-text">
          <span className="font-bold">Job Summary:</span>
          <span>

            {/* //here we change summary to description when backend connected */}
            {data.summary.length > 120
              ? data.summary.substring(0, 120)
              : data.summary}
          </span>
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
          Reprehenderit, voluptates deleniti maxime d
        </p>
      </div>

      {/* ------ bottom part ------ */}

      <div className="flex justify-between text-lg  items-center">
        <p className="text-lightgray-text">
          <span className="font-bold text-green-500">70%</span> AI Fit
          Score
        </p>

        <span
          className="font-bold text-orange-100 underline cursor-pointer"
          onClick={() =>
            navigate(`/startups/${startupDataBasedOnJob.id}/jobs/${data.id}`)
          }
        >
          View Details
        </span>
      </div>
    </div>
  );
}

export default SingleJobCard