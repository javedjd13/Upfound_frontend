import React from "react";
import StatCard from "./StatCard";
import JobSeekersTable from "./JobSeekersTable";
import PostedJobsTable from "./PostedJobsTable";
import stats from "../../../data/admin-data/dashboardStats.json";

const Dashboard = () => {
  return (
    <div className="max-w-[997px] w-full mx-auto   py-6 space-y-6">
      {/* Stat cards responsive row */}
      <div className="flex w-full gap-4">
        {stats.map((item, idx) => (
          <div key={idx} className="w-1/5">
            <StatCard
              label={item.label}
              value={item.value}
              isPrimary={idx === 0}
            />
          </div>
        ))}
      </div>

      <div className="space-y-6">
        {/* Job Seekers section */}
        <div className="flex justify-between items-center mb-1">
          <h2 className="text-[clamp(18px,4vw,24px)] font-semibold leading-tight tracking-tight font-urbanist">
            Job Seekers
          </h2>
        </div>
        <JobSeekersTable />

        {/* Posted Jobs section */}
        <div className="flex justify-between items-center mb-1">
          <h2 className="text-[clamp(18px,4vw,24px)] font-semibold leading-tight tracking-tight font-urbanist">
            Posted Jobs
          </h2>
        </div>
        <PostedJobsTable />
      </div>
    </div>
  );
};

export default Dashboard;
