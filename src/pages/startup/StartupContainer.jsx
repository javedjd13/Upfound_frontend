import React, { useEffect } from "react";
import company from "../../assets/company.png";
import { startupData } from "../../data/startup-data";
import { useParams } from "react-router";
import { Outlet } from "react-router";
import { useNavigate, useLocation } from "react-router";
import { useState } from "react";
import ApplyModal from "../../components/modals/applyModal";
import CompleteProfile from "../../components/modals/CompleteProfile";
import { toast } from "react-hot-toast";
import { useSelector } from "react-redux";
import { useGetStartupDetailsByIdQuery } from "../../redux/apis/jobApi";
import Loader from "../../components/common/Loader";
import { formatExperience } from "../../utils/formatExperience";

const StartupContainer = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { sidebarOpen } = useSelector((state) => state.handle);

  //here based on params we call api for startup
  const { startupId, jobId } = useParams();
  const [isApplyId, setIsApplyId] = useState("");
  const [applyQuestion , setApplyQuestion] = useState([]);
  const [completeProfile, setCompleteProfile] = useState(false);
  const [jobData, setJobData] = useState(null);

  const { data, isLoading } = useGetStartupDetailsByIdQuery(startupId);

  // if (data) {
  //   console.log("Clg ke andr ka data : ", data?.data);
  // }

  const singleStartupData = data?.data;

  //   if(jobId){
  //     jobData = singleStartupData.jobs.filter(
  //       (job) => job.id == jobId)[0];
  //  }

  // const [activeTab, setActiveTab] = useState(
  //   jobId || location.pathname.includes("jobs") ? "jobs" : "overview"
  // );

  const [activeTab, setActiveTab] = useState("overview");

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
    {
      label: "Culture and Benefits",
      value: "culture",
      path: `/startups/${startupId}/cultureandbenefits`,
    },
  ];

  // keep activeTab in sync with route
  useEffect(() => {
    if (jobId) {
      if (singleStartupData) {
        const selectedJob = singleStartupData?.jobIds?.filter(
          (job) => job._id === jobId
        );

        // console.log("selectedJob Startup:", selectedJob[0]);

        setJobData(selectedJob[0]);
      }

      setActiveTab("jobs");
    } else if (location.pathname.includes("jobs")) {
      setActiveTab("jobs");
    } else if (location.pathname.includes("culture")) {
      setActiveTab("culture");
    } else {
      setActiveTab("overview");
    }
  }, [location.pathname, jobId, startupId, activeTab]);

  const currentURL = `${window.location.origin}${location.pathname}`;

  const shareHandle = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: document.title,
          text: "Check this out!",
          url: currentURL,
        });
        // toast.success("Link shared successfully!");
      } catch (err) {
        // console.error("Share failed:", err.message);
        toast.error("Share failed. Please try again.");
      }
    } else {
      // Fallback: copy to clipboard
      try {
        await navigator.clipboard.writeText(currentURL);
        toast.success("Link copied to clipboard!");
      } catch (err) {
        // console.error("Copy failed:", err.message);
        toast.error("Copy failed. Please try again.");
      }
    }
  };

  const saveHandle = () => {};

  const profile = "hello";

  const applyHandler = (jobId) => {
    if (profile) {
      setIsApplyId(jobId);
      //here we add questions for applying by using setApplyQuestion
    } else {
      setCompleteProfile(true);
    }
  };


  // console.log(singleStartupData)
  // console.log("Job detail :", jobData)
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
              <div className="w-[80px] rounded-[6px] bg-lightgray-200">
                <img
                  src={singleStartupData?.companyPic || company}
                  alt={singleStartupData?.companyName}
                  className="object-cover w-full h-full"
                />
              </div>

              <div className=" flex flex-col gap-y-2 ">
                <h1 className="text-4xl  font-medium">
                  {singleStartupData?.companyName}
                </h1>
                {jobId && (
                  <div className="flex gap-x-1 items-center">
                    <h2 className="text-xl font-light capitalize">
                      {jobData?.jobRole} Ui UX Designer
                    </h2>
                    <p className="flex gap-x-1 font-medium text-lightgray-text">
                      <span>
                        {`(${formatExperience(jobData?.workExperience)} | `}
                      </span>
                      {jobData?.salaryFrom === 0 && jobData?.salaryTo === 0 ? (
                        <span>No Salary | </span>
                      ) : (
                        <span>{` ${jobData?.salaryFrom} - ${jobData?.salaryTo} /month | `}</span>
                      )}
                      <span>{jobData?.workMode} |</span>
                      <span>{`${jobData?.typeOfPosition})`}</span>
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* ---- btn part ----- */}

            <div className="flex items-start  gap-x-6 ">
              {/* ----- share or apply btn ----- */}
              {jobId ? (
                <button
                  onClick={() => applyHandler(jobId)}
                  className="cta-btn py-2 px-4 "
                >
                  Apply
                </button>
              ) : (
                <button
                  onClick={shareHandle}
                  className=" border-[1.3px] border-black-100 rounded-[5px] py-2 px-4 text-base font-bold bg-white-100 w-max hover:bg-black-100 hover:text-white-100 transition-all duration-300"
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

      {isApplyId && (
        <ApplyModal
          isApplyId={isApplyId}
          onClose={() => setIsApplyId("")}
        />
      )}

      {completeProfile && (
        <CompleteProfile setCompleteProfile={setCompleteProfile} />
      )}
    </div>
  );
};

export default StartupContainer;
