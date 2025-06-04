import React, { useEffect, useState } from "react";
import Founders from "../../components/startup/Founders";
import OpenRoles from "../../components/startup/OpenRoles";
import { useParams } from "react-router";
import { startupData } from "../../data/startup-data";
import SimilarJobsCard from "../../components/startup/SimilarJobsCard";

//

// {
//   role: "frontend Designer",
//   location: "Remote",
//   country: "India",
//   city: ["Delhi", "Mumbai", "Pune"],
//   minSalary: 7,
//   maxSalary: 9,
//   equity: "0.1%",
//   experience: "2-3 years",
//   domain: "Product Design",
//   employmentType: "contract",
//   aboutRole:
//     "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt. Lorem ipsum dolor sit amet. ",
//   jobDescription:
//     "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ",

//   datePosted: "2025-05-22T00:00:00Z",
// },

const JobDescription = ({ setActiveTab, startup }) => {
  const [jobData, setJobData] = useState(null);
  const [selectedStartupData, setSelectedStartupData] = useState(startup);

  const { startupId, jobId } = useParams();

  useEffect(() => {
    const selectedStartup = startupData.filter(
      (startup) => startup.id == startupId
    );
    const selectedJob = selectedStartup[0].jobs.filter(
      (job) => job.id == jobId
    );
    setSelectedStartupData(selectedStartup[0]);
    setJobData(selectedJob[0]);
  }, [startupId, jobId]);

  // console.log(appliedJob);
  // console.log(companyData);

  //here  we fetch similar jobs data from api
  const similarJobs = [...new Set(startupData.flatMap((item) => item.jobs))];

  return (
    <div className="flex justify-between gap-x-12 ">
      {/* ------ jobs descriptions ----- */}

      <div className="w-[65%]  flex flex-col gap-y-6">
        {/* ----- about the role section ---- */}

        <div className="flex flex-col gap-y-3">
          <h2 className="font-semibold text-lg">About the Role</h2>
          <p className="text-lightgray-text text-sm leading-[22px]">
            {jobData?.aboutRole}
          </p>
        </div>

        {/* ------ company overview ----- */}

        <div className="flex flex-col gap-y-3">
          <h2 className="font-semibold text-lg">Company Overview</h2>
          <p className="text-lightgray-text text-sm leading-[22px]">
            {selectedStartupData?.aboutCompany}
          </p>
        </div>

        {/* ---- founders --- */}
        {selectedStartupData && <Founders data={selectedStartupData} />}

        {/* ---- all listing roles ---- */}

        <div className="flex flex-col gap-y-2 w-full">
          {selectedStartupData?.jobs.map((item, idx) => (
            <OpenRoles key={idx} data={item} setActiveTab={setActiveTab} />
          ))}
        </div>
      </div>

      {/* ----- similar job section ---- */}

      <div className="w-[30%]  flex flex-col gap-y-3 ">
        <h2 className="text-lg font-semibold">Similar Jobs</h2>
        <div className="flex flex-col border border-lightgray-100 rounded-t-[20px]">
          {similarJobs.map((job, idx) => (
            <SimilarJobsCard key={idx} idx={idx} data={job} startupData={startupData} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default JobDescription;
