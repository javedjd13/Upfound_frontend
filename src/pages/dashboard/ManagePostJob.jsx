import React, { useEffect, useState } from "react";
import axios from "axios";
import ManageJobs from "../../components/dashboard/manage-job-post/ManageJobs";

const ManagePostJob = () => {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const fetchJobs = async () => {
      const res = await axios.get(
        "http://localhost:5030/api/v1/job/company/6873fbad161bf562296f71fd?date=asc",
        {
          headers: {
            Authorization: `Bearer ${"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2ODczNTI2YjVlZWE2MWUyNWM2YmYzODMiLCJyb2xlIjoiSk9CU0VFS0VSIiwiaWF0IjoxNzUyNDMwNjQ1LCJleHAiOjE3NTI1MTcwNDV9.Zyd1_HLFSc-ulRCIt11B9D-atEcDQKB_FYBb-3cHsSI"}`,
          },
        }
      );

      const mappedJobs = res.data.data.jobs.map((job) => ({
        id: job._id,
        role: job.jobRole,
        country: job.country,
        city: job.city,
        postedBy: "John Doe",
        workMode: job.workMode?.toLowerCase(),
        minSalary: job.salaryFrom,
        maxSalary: job.salaryTo,
        equity: `${job.equityFrom}% - ${job.equityTo}%`,
        department: "", // fill if available
        status: job.jobStatus === "REVIEW" ? "active" : "inactive",
        datePosted: job.createdAt.split("T")[0],
        response: [],
      }));

      setJobs(mappedJobs);
    };

    fetchJobs();
  }, []);

  return (
    <div className="w-full bg-white-100 rounded-[20px] py-8 px-8 container-shadow">
      <ManageJobs jobData={jobs} />
    </div>
  );
};

export default ManagePostJob;
