import React from 'react'
import company from '../../assets/company.png';
import { BsThreeDotsVertical } from "react-icons/bs";

const SimilarJobsCard = ({idx , data , startupData}) => {


    //here we add onclick on similar job cards so user can navigate to that job description page , so after integrating with backend we can use navigate function to go to that job description page

  return (
    <div
      className={`py-5 px-5 border-b border-lightgray-100  w-full flex flex-col gap-y-2  hover:bg-lightgray-200 transition-all duration-300 cursor-pointer 
        ${idx === 0 ? "rounded-t-[20px] " : ""}`}
    >
      {/* ----- top part ---- */}

      <div className="flex gap-x-8 justify-between items-center">
        <div className="flex gap-x-3 items-center">
          {/* ----- companyn logo ---- */}

          <div className="w-[28px] h-[28px] ">
            <img
              src={company}
              alt="company-logo"
              className="w-full h-full object-cover rounded-[8px]"
            />
          </div>

          {/* ----- title ---- */}

          {/* here we write company name of given job */}
          <h2 className="text-sm font-medium">Sublime Labs Tech</h2>
        </div>
        <span>
          <BsThreeDotsVertical className="text-lg cursor-pointer text-lightgray-text" />
        </span>
      </div>

      {/* ----- bottom part ----- */}

      <div className="flex flex-col gap-y-1 text-lightgray-text pl-4">
        <p className="text-[12px] capitalize font-medium text-black-100">
          {data.role}
        </p>
        <p className="text-[12px]">{data.location}</p>
        <p className="text-[12px]">{`${data.minSalary}-${data.maxSalary} LPA`}</p>
      </div>
    </div>
  );
}

export default SimilarJobsCard