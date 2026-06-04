import React, { useEffect } from "react";
import company from "../../assets/company.png";
// import { startupData } from "../../data/startup-data";
import { useParams } from "react-router";
import { Outlet } from "react-router";
import { useNavigate, useLocation } from "react-router";
import { useState } from "react";
import ApplyModal from "../../components/modals/ApplyModal";
import CompleteProfile from "../../components/modals/CompleteProfile";
import { toast } from "react-hot-toast";
import { useSelector } from "react-redux";
import { useGetStartupDetailsByIdQuery } from "../../redux/apis/jobApi";
import Loader from "../../components/common/Loader";
import { formatExperience } from "../../utils/formatExperience";
import { useGetAppliedJobsQuery } from "../../redux/apis/jobApi";
import { useGetJobseekerProfileQuery } from "../../redux/apis/profileApi";

const StartupContainer = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [alreadyApplied, setAlreadyApplied] = useState([]);
  const { sidebarOpen } = useSelector((state) => state.handle);

  const { startupId, jobId } = useParams();

  const { data, isLoading: startupLoading } =
    useGetStartupDetailsByIdQuery(startupId);
  const singleStartupData = data?.data;

  const { data: applyJobData, isLoading: applyLoading } =
    useGetAppliedJobsQuery();

  const { data: jobseekerProfile, isLoading: profileLoading } =
    useGetJobseekerProfileQuery();

  const isLoading = startupLoading || applyLoading || profileLoading;
  const profileData = jobseekerProfile?.data;

  const { companyName, companyPic } = singleStartupData?.companyDetails || {};

  const tabs = [
    {
      label: "Company Overview",
      value: "overview",
      path: `/startups/${startupId}/overview`,
    },
    {
      label: "Jobs",
      value: "jobs",
      path: `/startups/${startupId}/jobs`,
    },
    // {
    //   label: "Culture and Benefits",
    //   value: "culture",
    //   path: `/startups/${startupId}/cultureandbenefits`,
    // },
  ];

  const [activeTab, setActiveTab] = useState("overview");
  const [jobData, setJobData] = useState(null);
  const [isApplyOpen, setIsApplyOpen] = useState(false);
  // const [applyQuestion, setApplyQuestion] = useState([]);
  const [completeProfile, setCompleteProfile] = useState(false);

  const currentURL = `${window.location.origin}${location.pathname}`;

  //check this job is already applied or not
  useEffect(() => {
    console.log("applied job Data", applyJobData);
    if (Array.isArray(applyJobData?.data)) {
      const exist = applyJobData.data.some((job) => job?.jobId?._id === jobId);

      setAlreadyApplied(exist);
    }
  }, [applyJobData, location.pathname, jobId]);

  // Keep active tab in sync
  useEffect(() => {
    if (jobId) {
      setActiveTab("jobs");
    } else if (location.pathname.includes("jobs")) {
      setActiveTab("jobs");
    } else {
      setActiveTab("overview");
    }
  }, [location.pathname, jobId]);

  // When jobId changes, update jobData
  useEffect(() => {
    if (singleStartupData && jobId) {
      const selectedJob = singleStartupData?.companyDetails?.jobIds?.find(
        (job) => job._id === jobId
      );
      setJobData(selectedJob || null);
    } else {
      setJobData(null);
    }
  }, [singleStartupData, jobId]);

  const shareHandle = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: document.title,
          text: "Check this out!",
          url: currentURL,
        });
      } else {
        await navigator.clipboard.writeText(currentURL);
        toast.success("Link copied to clipboard!");
      }
    } catch {
      toast.error("Share failed. Please try again.");
    }
  };

  const applyHandler = () => {
    if (alreadyApplied) {
      return toast.error("You already applied for this job");
    }
    if (
      profileData?.bio &&
      profileData?.documentUrl &&
      profileData?.activelyLooking &&
      profileData?.nextJobGoals
    ) {
      setIsApplyOpen(true);
    } else {
      setCompleteProfile(true);
    }
  };
  console.log("startup data : ", jobData);
  if (isLoading) return <Loader />;

  return (
    <div className=" pt-12 pb-12 w-full  bg-offwhite-bg  ">
      <div
        className={`
      bg-white rounded-2xl  pt-8 pb-10  px-10 overflow-auto  relative border border-lightgray-200
      ${sidebarOpen ? "w-[88%] ml-20" : "w-[86%] ml-10"}
        `}
      >
        <div className=" mx-auto  flex flex-col gap-y-8 justify-between relative ">
          {/* ----- top part ------ */}

          <div className="flex gap-x-12 justify-between">
            {/* ----- title part ---- */}

            <div className="flex items-center gap-x-8 ">
              <div className="w-[80px] h-[80px] rounded-[6px] bg-lightgray-200">
                <img
                  src={companyPic || company}
                  alt={companyName}
                  className="object-cover w-full h-full rounded-[6px]"
                />
              </div>

              <div className=" flex flex-col gap-y-2 ">
                <h1 className="text-4xl  font-medium">{companyName}</h1>
                {jobId && jobData && (
                  <div className="flex gap-x-2 items-center">
                    <h2 className="text-xl font-light capitalize">
                      {jobData?.jobRole}
                    </h2>
                    <p className="flex gap-x-1 font-medium text-lightgray-text">
                      <span>
                        {`(${formatExperience(jobData?.workExperience)} | `}
                      </span>

                      {/* salary */}
                      {jobData?.salaryFrom === 0 && jobData?.salaryTo === 0 ? (
                        <span>No Salary</span>
                      ) : (
                        <span>{`${jobData?.salaryFrom} - ${jobData?.salaryTo} /month`}</span>
                      )}

                      {/* equity (only if exists) */}
                      {jobData?.equityFrom > 0 && jobData?.equityTo > 0 && (
                        <span>{` + ${jobData?.equityFrom}% - ${jobData?.equityTo}% Equity`}</span>
                      )}

                      {/* other details */}
                      <span>{` | ${jobData?.workMode} |`}</span>
                      <span>{`${jobData?.typeOfPosition})`}</span>
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* ---- btn part ----- */}

            <div className="flex items-start  gap-x-6 ">
              {/* ----- share or apply btn ----- */}
              {jobId && jobData ? (
                <button
                  onClick={() => applyHandler()}
                  className={` py-2 px-4 
                    ${
                      alreadyApplied
                        ? " opacity-70 cursor-not-allowed border rounded-[7px] bg-orange-200 text-white-100"
                        : "cta-btn"
                    }
                    `}
                >
                  {alreadyApplied ? "Already Applied" : "Apply"}
                </button>
              ) : (
                <button
                  // disabled={!jobData }
                  onClick={shareHandle}
                  className={`border-[1.3px] border-black-100 rounded-[5px] py-2 px-4 text-base font-bold bg-white-100 w-max 
                    ${
                      !jobData && jobId
                        ? "opacity-40  cursor-not-allowed"
                        : "cursor-pointer hover:bg-black-100 hover:text-white-100 transition-all duration-300"
                    }
                    `}
                >
                  Share
                </button>
              )}

              {/* ------ save btn ----- */}
              {/* <button
                onClick={saveHandle}
                className="border-[1.3px] border-black-100 rounded-[5px] py-2 px-4 text-base font-bold bg-white-100 w-max hover:bg-black-100 hover:text-white-100 transition-all duration-300"
              >
                Save
              </button> */}
            </div>
          </div>

          {/* ----- tabs part ----- */}

          <div className="flex gap-x-8 w-[60%] border-b border-lightgray-100 text-sm font-medium pt-4">
            {tabs.map((tab, idx) => (
              <button
                key={idx}
                className={` border-b-[3px] 
                      ${
                        activeTab === tab.value
                          ? "border-orange-100"
                          : "border-white"
                      }
                    `}
                onClick={() => {
                  setActiveTab(tab.value);
                  navigate(tab.path);
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* ---- tab based components ----- */}

          <div className="py-1">
            <Outlet
              context={{
                singleStartupData,
                activeTab,
                setActiveTab,
              }}
            />
          </div>
        </div>
      </div>

      {isApplyOpen && (
        <ApplyModal jobData={jobData} onClose={() => setIsApplyOpen(false)} />
      )}

      {completeProfile && (
        <CompleteProfile setCompleteProfile={setCompleteProfile} />
      )}
    </div>
  );
};

export default StartupContainer;
