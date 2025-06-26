import React from "react";
import { useState } from "react";
import JobCard from "./JobCard";

const ManageJobs = ({ jobData }) => {
  const dateFilterOptions = [
    { label: "Today", value: "today" },
    { label: "Yesterday", value: "yesterday" },
    { label: "This Week", value: "week" },
    { label: "Last 15 Days", value: "last15" },
    { label: "This Month", value: "month" },
  ];

  const [selectedDateFilter, setSelectedDateFilter] = useState("");

  const activeJobs = jobData.filter((job) => job.status === "active").length;
  return (
    <div className="w-full bg-white-100 rounded-[20px] py-6 px-8 flex flex-col gap-y-6 container-shadow ">
      {/* ------- counts --- */}
      <div className="flex justify-evenly">
        {/* ------ number of jobs ----- */}
        <div className="flex gap-x-4 items-center text-xl font-semibold">
          <p className=" text-lightgray-text ">Number of jobs posted</p>
          <span className="py-1 px-4 flex justify-center items-center text-black rounded-[6px] border border-orange-100">
            {jobData.length}
          </span>
        </div>

        {/* ------ number of active jobs ----- */}
        <div className="flex gap-x-4 items-center text-xl font-semibold">
          <p className=" text-lightgray-text ">Number of active posted</p>
          <span className="py-1 px-4 flex justify-center items-center text-black rounded-[6px] border border-orange-100">
            {activeJobs}
          </span>
        </div>
      </div>

      {/* ----- filter part ---- */}

      <div className="flex justify-between">
        {/* ----- Date posted ---- */}

        <div>
          <select
            className="border border-lightgray-100 px-6 py-2 rounded-[7px]  text-[12px] drop "
            value={selectedDateFilter}
            onChange={(e) => setSelectedDateFilter(e.target.value)}
          >
            <option value=""> Date Posted</option>
            {dateFilterOptions.map((opt) => (
              <option
                key={opt.value}
                value={opt.value}
                className="bg-white-100"
              >
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* ----- Export As---- */}

        <div>
          <select className="border border-lightgray-100 px-6 py-2 rounded-[7px]  text-[12px] drop ">
            <option>Export As</option>
          </select>
        </div>
      </div>

      {/* ------ job cards ----- */}

      <div className="flex flex-col gap-y-4">
        {jobData.map((job, idx) => (
          <JobCard key={idx} jobData={job} />
        ))}
      </div>
    </div>
  );
};

export default ManageJobs;
