import React from "react";
import StatCard from "./StatCard";
import JobSeekersTable from "./JobSeekersTable";
import PostedJobsTable from "./PostedJobsTable";
import stats from "../../data/admin-data/dashboardStats.json";

const Dashboard = () => {
  return (
    <div className="max-w-[997px] mx-auto p-4 space-y-6">
      <div className="flex flex-wrap gap-4">
        {stats.map((item, idx) => (
          <StatCard
            key={idx}
            label={item.label}
            value={item.value}
            isPrimary={idx === 0}
          />
        ))}
      </div>

      <div className="space-y-6">
        <div className="flex justify-between items-center mb-1">
          <h2
            className="text-[24px] font-semibold leading-[100%] tracking-[0] font-urbanist"
            style={{ width: "129px", height: "29px" }}
          >
            Job Seekers
          </h2>
        </div>

        <JobSeekersTable />
        <div className="flex justify-between items-center mb-1">
          <h2
            className="text-[24px] font-semibold leading-[100%] tracking-[0] font-urbanist"
            style={{ width: "129px", height: "29px" }}
          >
            Posted Jobs
          </h2>
        </div>

        <PostedJobsTable />
      </div>
    </div>
  );
};

export default Dashboard;
