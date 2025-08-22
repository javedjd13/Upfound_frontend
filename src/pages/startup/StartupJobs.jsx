import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { useParams, Link } from 'react-router-dom';
import facebook from "../../assets/icons/facebook.svg";
import linkedin from "../../assets/icons/linkedin.svg";
import x from "../../assets/icons/x.svg";
import JobCards from '../../components/startup/JobCards';
import JobDescription from './JobDescription';
import WebsiteCard from '../../components/startup/WebsiteCard';

const StartupJobs = () => {
  const { singleStartupData, setActiveTab } = useOutletContext();
  const jobs = singleStartupData?.companyDetails?.jobIds;

  const {
    companySummary,
    websiteLink,
    socialLink,
  } = singleStartupData?.companyDetails || {};

  const { startupId, jobId } = useParams();

  // ✅ state for "Read More"
  const [showFullSummary, setShowFullSummary] = useState(false);
  const charLimit = 1000; // adjust limit as needed

  return (
    <div className="w-full">
      {startupId && jobId ? (
        <JobDescription setActiveTab={setActiveTab} />
      ) : (
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-x-8 justify-between relative">
          {/* ----- center part ----- */}
          <div className="w-full lg:w-[60%] flex flex-col overflow-hidden">
            {jobs?.length > 0 ? (
              jobs.map((job, idx) => <JobCards key={idx} jobData={job} />)
            ) : (
              <div className="h-[200px] flex justify-center items-center font-semibold">
                <p>No Jobs Available</p>
              </div>
            )}
          </div>

          {/* ----- about part ----- */}
          <div className="w-full lg:w-[35%] pl-0 lg:pl-4">
            <div className="border rounded-[10px] h-max border-lightgray-100 py-6 sm:py-8 px-4 sm:px-6 flex flex-col gap-y-6">
              
              {/* ----- about the company ---- */}
              <div className="flex flex-col gap-y-2">
                <h2 className="text-base font-semibold text-lightgray-text">
                  About the Company
                </h2>
                {companySummary && (
                  <p className="text-sm font-normal text-lightgray-text leading-[22px] text-justify">
                    {showFullSummary || companySummary.length <= charLimit
                      ? companySummary
                      : companySummary.substring(0, charLimit) + "..."}
                  </p>
                )}
                {companySummary && companySummary.length > charLimit && (
                  <button
                    onClick={() => setShowFullSummary(!showFullSummary)}
                    className="text-blue-600 text-sm font-medium w-fit"
                  >
                    {showFullSummary ? "Read Less" : "Read More"}
                  </button>
                )}
              </div>

              {/* ------ websites --- */}
              {websiteLink || socialLink?.length > 0 ? (
                <WebsiteCard
                  websiteLink={websiteLink}
                  socialLink={socialLink}
                  data={singleStartupData}
                  isBorder={false}
                  isPadding={false}
                />
              ) : null}

              <div className="flex flex-col gap-y-3">
                <div className="flex flex-col gap-y-2">
                  <h2 className="text-base font-semibold text-lightgray-text">
                    Websites
                  </h2>
                  {singleStartupData.websites && (
                    <Link
                      to={singleStartupData.websites}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-700 break-all"
                    >
                      {singleStartupData.websites}
                    </Link>
                  )}
                </div>

                <div className="flex flex-col gap-y-2">
                  <h2 className="text-base text-lightgray-text font-semibold">
                    Connect with Us!
                  </h2>
                  <div className="flex items-center gap-x-4">
                    {singleStartupData.linkedin && (
                      <Link
                        to={singleStartupData.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-[24px] h-[24px]"
                      >
                        <img
                          src={linkedin}
                          alt="linkedin"
                          className="w-full h-full object-cover"
                        />
                      </Link>
                    )}

                    {singleStartupData.x && (
                      <Link
                        to={singleStartupData.x}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-[24px] h-[24px]"
                      >
                        <img
                          src={x}
                          alt="x"
                          className="w-full h-full object-cover"
                        />
                      </Link>
                    )}

                    {singleStartupData.facebook && (
                      <Link
                        to={singleStartupData.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-[24px] h-[24px]"
                      >
                        <img
                          src={facebook}
                          alt="facebook"
                          className="w-full h-full object-cover"
                        />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StartupJobs;
