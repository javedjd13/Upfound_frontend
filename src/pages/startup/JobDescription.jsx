import React, { useEffect, useState } from "react";
import Founders from "../../components/startup/Founders";
import OpenRoles from "../../components/startup/OpenRoles";
import { useParams } from "react-router";
// import { startupData } from "../../data/startup-data";
import SimilarJobsCard from "../../components/startup/SimilarJobsCard";
import { useGetStartupDetailsByIdQuery } from "../../redux/apis/jobApi";
import { useGetSimilarJobsQuery } from "../../redux/apis/jobApi";

import Loader from "../../components/common/Loader";
import WebsiteCard from "../../components/startup/WebsiteCard";

const JobDescription = ({ setActiveTab }) => {

  const [similarJobsArr, setSimilarJobsArr] = useState([]);
  const [jobData, setJobData] = useState(null);
  const { startupId, jobId } = useParams();

  const { data: startupData, isLoading: startupLoading } =
    useGetStartupDetailsByIdQuery(startupId);
  const { data: similarJobData, isLoading: similarJobLoading } =
    useGetSimilarJobsQuery(jobId);




  const startup = startupData?.data;


  const {
    companySummary,
    jobIds,
    websiteLink,
    socialLink,
  } = startup?.companyDetails || {}

  const founderData = startup?.recruiterProfile || {};



  useEffect(() => {
    const similarJobfilterData = similarJobData?.data?.filter(
      (simJob) => simJob._id !== jobId
    );



    // if(similarJobfilterData){
    //   console.log("123 : ", similarJobfilterData)
    // }

    setSimilarJobsArr(similarJobfilterData);
  }, [similarJobData]);

  const isLoading = startupLoading || similarJobLoading ;

  // console.log("Description mei : ", startup);

  useEffect(() => {
    if (jobId) {

      const selectedJob = jobIds?.filter((job) => job._id === jobId);
      if (selectedJob) {
        setJobData(selectedJob[0]);
        // console.log("selected Job:", selectedJob[0]);
      }
      
    }

    // setJobData(selectedJob[0]);

    // console.log("selected Job:", selectedJob)
  }, [startupId, jobId]);

  //here  we fetch similar jobs data from api

  if (isLoading) return <Loader />;

  return (
    <>
      {jobData ? (
        <div className="flex justify-between gap-x-12 ">
          {/* ------ jobs descriptions ----- */}

          <div className="w-[65%]  flex flex-col gap-y-8">
            {/* ----- about the role section ---- */}

            <div className="flex flex-col gap-y-3">
              <h2 className="font-semibold text-lg">About the Role</h2>
              <p className="text-lightgray-text text-sm leading-[22px] overflow-hidden">
                {jobData?.jobDescription}
              </p>
            </div>

            {/* ------ company overview ----- */}

            <div className="flex flex-col gap-y-3">
              <h2 className="font-semibold text-lg">Company Overview</h2>
              <p className="text-lightgray-text text-sm leading-[22px]">
                {companySummary}
              </p>
            </div>

            {/* ---- founders --- */}
            {founderData && <Founders data={founderData} />}

            {/* ---- all listing roles ---- */}

            <div className="flex flex-col w-full gap-y-4">
              <h2 className="text-base font-medium">Open Roles</h2>

              {jobIds?.length > 0 ? (
                <div className="flex flex-col gap-y-2">
                  {jobIds?.map((item, idx) => (
                    <OpenRoles
                      key={idx}
                      data={item}
                      setActiveTab={setActiveTab}
                    />
                  ))}
                </div>
              ) : (
                <p className="text-lightgray-text ">No open roles available</p>
              )}
            </div>
          </div>

          {/* ----- similar job section ---- */}

          <div className="w-[30%]  flex flex-col gap-y-6 ">
            <div className="flex flex-col gap-y-3">
              <h2 className="text-lg font-semibold">Similar Jobs</h2>
              <div
                className={`flex flex-col border border-lightgray-100 
            ${
              similarJobsArr && similarJobsArr.length > 0
                ? "rounded-t-[20px]"
                : "rounded-[20px]"
            }
            `}
              >
                {similarJobsArr && similarJobsArr.length > 0 ? (
                  similarJobsArr.map((job, idx) => (
                    <SimilarJobsCard
                      key={idx}
                      idx={idx}
                      data={job}
                      startupData={startup}
                    />
                  ))
                ) : (
                  <div className="h-[150px] flex items-center justify-center font-semibold">
                    No Similar Jobs Found
                  </div>
                )}
              </div>
            </div>
            {/* ----- website and social links ----- */}
            {websiteLink || socialLink?.length > 0 ? (
              <WebsiteCard
                websiteLink={websiteLink}
                socialLink={socialLink}
                isBorder={true}
                isPadding={true}
              />
            ) : null}
          </div>
        </div>
      ) : (
        <div className="h-[200px] flex flex-col items-center justify-center gap-y-4">
          <h2 className="font-semibold text-lg">Job Not Found</h2>
          <p className="text-lightgray-text text-sm leading-[22px]">
            We're sorry, but the job you are looking for does not exist.
          </p>
        </div>
      )}
    </>
  );
};

export default JobDescription;
