import React, { useEffect, useState } from "react";
import axios from "axios";
import ManageJobs from "../../components/dashboard/manage-job-post/ManageJobs";

const ManagePostJob = () => {
  const [jobs, setJobs] = useState([]);
  const [totalJobs, setTotalJobs] = useState(0);
  const [openCount, setOpenCount] = useState(0);
  const [dateFilter, setDateFilter] = useState({});
  const persistRoot = localStorage.getItem("persist:root");
  const parsedRoot = JSON.parse(persistRoot);
  const authData = JSON.parse(parsedRoot.auth); // "auth" itself is a stringified object

  const token = authData.token;
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const params = new URLSearchParams();
        console.log("params", params);
        if (dateFilter.startDate && dateFilter.endDate) {
          params.append("startDate", dateFilter.startDate);
          params.append("endDate", dateFilter.endDate);
        }

        const res = await axios.get(
          `${import.meta.env.VITE_BASE_URL}/job/company?${params.toString()}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (res.data.success) {
          setTotalJobs(res.data.data.totalCount);
          setOpenCount(res.data.data.openCount);
          const mappedJobs = res.data.data.jobs.map((job) => ({
            id: job._id,
            role: job.jobRole,
            country: job.country,
            city: job.city,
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
      } catch (err) {
        console.error("Error fetching jobs:", err.message);
      }
    };

    fetchJobs();
  }, [dateFilter]);

  return (
    <div className="w-full bg-white-100 rounded-[20px] py-8 px-8 container-shadow">
      <ManageJobs
        jobData={jobs}
        totalJobs={totalJobs}
        openCount={openCount}
        onDateFilterChange={setDateFilter}
      />
    </div>
  );
};

export default ManagePostJob;
