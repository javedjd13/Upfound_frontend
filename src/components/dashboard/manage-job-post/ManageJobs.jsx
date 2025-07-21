import React, { useState, useEffect } from "react";
import JobCard from "./JobCard";

const ManageJobs = ({ jobData, totalJobs, openCount, onDateFilterChange }) => {
  const dateFilterOptions = [
    { label: "Today", value: "today" },
    { label: "Yesterday", value: "yesterday" },
    { label: "This Week", value: "week" },
    { label: "Last 15 Days", value: "last15" },
    { label: "This Month", value: "month" },
  ];

  const [selectedDateFilter, setSelectedDateFilter] = useState("");
  useEffect(() => {
    const now = new Date();
    let startDate = null;
    let endDate = null;

    switch (selectedDateFilter) {
      case "today":
        startDate = new Date(now);
        endDate = new Date(now);
        break;

      case "yesterday":
        startDate = new Date(now);
        startDate.setDate(startDate.getDate() - 1);
        endDate = new Date(startDate); // same as start
        break;

      case "week":
        startDate = new Date(now);
        startDate.setDate(startDate.getDate() - 6); // last 6 days + today = 7 days
        endDate = new Date(now);
        break;

      case "last15":
        startDate = new Date(now);
        startDate.setDate(startDate.getDate() - 14); // last 14 days + today = 15 days
        endDate = new Date(now);
        break;

      case "month":
        startDate = new Date(now.getFullYear(), now.getMonth(), 1); // first day of current month
        endDate = new Date(now);
        break;

      default:
        onDateFilterChange({});
        return;
    }

    const formatDate = (date) => date.toISOString().split("T")[0];

    onDateFilterChange({
      startDate: formatDate(startDate),
      endDate: formatDate(endDate),
    });
  }, [selectedDateFilter, onDateFilterChange]);

  return (
    <div className="w-full flex flex-col gap-y-6">
      {/* ------- counts --- */}
      <div className="flex justify-evenly">
        {/* ------ number of jobs ----- */}
        <div className="flex gap-x-4 items-center text-xl font-semibold">
          <p className="text-lightgray-text">Number of jobs posted</p>
          <span className="py-1 px-4 flex justify-center items-center text-black rounded-[6px] border border-orange-100">
            {totalJobs}
          </span>
        </div>

        {/* ------ number of active jobs ----- */}
        <div className="flex gap-x-4 items-center text-xl font-semibold">
          <p className="text-lightgray-text">Number of active posted</p>
          <span className="py-1 px-4 flex justify-center items-center text-black rounded-[6px] border border-orange-100">
            {openCount}
          </span>
        </div>
      </div>

      {/* ----- filter part ---- */}
      <div className="flex justify-between">
        <div>
          <select
            className="border border-lightgray-100 px-6 py-2 rounded-[7px] text-[12px]"
            value={selectedDateFilter}
            onChange={(e) => setSelectedDateFilter(e.target.value)}>
            <option value="">Date Posted</option>
            {dateFilterOptions.map((opt) => (
              <option
                key={opt.value}
                value={opt.value}
                className="bg-white-100">
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* ------ job cards ----- */}
      <div className="flex flex-col gap-y-4">
        {jobData.length > 0 ? (
          jobData.map((job, idx) => <JobCard key={idx} jobData={job} />)
        ) : (
          <div className="text-center text-gray-500 text-sm py-4">
            No jobs found.
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageJobs;
