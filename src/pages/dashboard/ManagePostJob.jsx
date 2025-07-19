import React, { useEffect, useState } from "react";
import axios from "axios";
import ManageJobs from "../../components/dashboard/manage-job-post/ManageJobs";

const ManagePostJob = () => {
  const [jobs, setJobs] = useState([]);
  const [totalJobs, setTotalJobs] = useState(0);
  const [openCount, setOpenCount] = useState(0);

  useEffect(() => {
    const fetchJobs = async () => {
      const res = await axios.get("http://localhost:5030/api/v1/job/company/", {
        headers: {
          Authorization: `Bearer ${"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2ODdiNTFlNjkyY2JiZTA0NzIzYzY2MWIiLCJyb2xlIjoiUkVDUlVJVEVSIiwiaWF0IjoxNzUyOTE3Mzc0LCJleHAiOjE3NTMwMDM3NzR9.44EyYwWwrALhORXPUifNrjIm6Z1SRMllcdtOAwsU0Ys"}`,
        },
      });

      if (res.data.success) {
        setTotalJobs(res.data.data.totalCount);
        setOpenCount(res.data.data.openCount);
        const mappedJobs = res.data.data.jobs.map((job) => ({
          id: job._id,
          role: job.jobRole,
          country: job.country,
          city: job.city,
          // postedBy: "John Doe",
          workMode: job.workMode?.toLowerCase(),
          workExperience: job.workExperience,
          minSalary: job.salaryFrom,
          maxSalary: job.salaryTo,
          equity: `${job.equityFrom}% - ${job.equityTo}%`,
          description: job.jobDescription,
          status: job.jobStatus,
          workType: job.typeOfPosition,
          datePosted: job.createdAt.split("T")[0],
          applicantId: job.applicantId,
        }));
        setJobs(mappedJobs);
      } else {
        console.error("Failed to fetch jobs:", res.data.message);
      }
    };

    fetchJobs();
  }, []);

  return (
    <div className="w-full bg-white-100 rounded-[20px] py-8 px-8 container-shadow">
      <ManageJobs jobData={jobs} totalJobs={totalJobs} openCount={openCount} />
    </div>
  );
};

export default ManagePostJob;
