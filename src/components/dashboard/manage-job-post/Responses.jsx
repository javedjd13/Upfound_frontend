import React, { useState, useEffect } from "react";
import { useParams } from "react-router";
import { managePostJobData } from "../../../data/manage-job-data";
import ResponseCard from "./ResponseCard";

const Responses = () => {
  const { managePostJobId } = useParams();

  if (!managePostJobId) return null;

  const [activeTab, setActiveTab] = useState("review");
  const [filteredCandidates, setFilteredCandidates] = useState([]);

  const job = managePostJobData.find(
    (job) => job.id === Number(managePostJobId)
  );

  if (!job) return <div className="h-[500px] text-xl font-semibold flex items-center justify-center">No job found with this ID.</div>;

  const jobResponses = job.response || [];

  console.log("Job Responses:", jobResponses);

  const statusTab = [
    {
      id: 1,
      title: "For Review",
      value: "review",
    },
    {
      id: 2,
      title: "Shortlisted",
      value: "shortlisted",
    },
    {
      id: 3,
      title: "Rejected",
      value: "rejected",
    },
  ];

  useEffect(() => {
    if (activeTab === "review") {
      setFilteredCandidates(jobResponses);
    } else {
      const filtered = jobResponses.filter(
        (candidate) => candidate.selectionStatus === activeTab
      );
      setFilteredCandidates(filtered);
    }
  }, [activeTab, jobResponses]);


  const handleStatusChange = (candidateId, newStatus) => {

    //Replace with backend logic

    const updatedResponses = jobResponses.map((candidate) =>
      candidate.id === candidateId
        ? { ...candidate, selectionStatus: newStatus }
        : candidate
    );

    job.response = updatedResponses; // Simulate mutation

    // Update filtered list
    if (activeTab === "review") {
      setFilteredCandidates(updatedResponses);
    } else {
      const filtered = updatedResponses.filter(
        (c) => c.selectionStatus === activeTab
      );
      setFilteredCandidates(filtered);
    }
  };

  return (
    <div className="flex flex-col gap-y-6">
      {/* ---- job role --- */}

      <h2 className="text-xl font-semibold text-lightgray-text">{job.role}</h2>

      {/* ------ filter btns ---- */}

      <div className="flex justify-between items-center text-[12px]">
        {/* ------ response status btns ----- */}

        <div className="flex gap-x-8 items-center">
          {statusTab.map((tab) => (
            <button
              onClick={() => setActiveTab(tab.value)}
              key={tab.id}
              className={`border  text-center rounded-[6px] font-medium py-2 px-6 text-[12px] hover:bg-orange-100 hover:border-orange-100 hover:text-white-100 transition-all duration-300
                ${
                  activeTab === tab.value
                    ? "bg-orange-100 border-orange-100 text-white-100"
                    : "bg-white-100 border-black-100 text-black-100"
                }
                `}
            >
              {tab.title}
            </button>
          ))}
        </div>

        {/* ----- Export As---- */}

        <div>
          <select className="border border-lightgray-100 px-6 py-[9px] rounded-[7px]   drop ">
            <option>Export As</option>
          </select>
        </div>
      </div>

      {/* ------ response cards ---- */}

      <div className="flex flex-col gap-y-6 ">
        {filteredCandidates.length > 0 ? (
          filteredCandidates.map((response, idx) => (
            <ResponseCard
              key={idx}
              responseData={response}
              onStatusChange={handleStatusChange}
              isCheckResponse={true}
            />
          ))
        ) : (
          <div className="h-[300px] flex justify-center items-center text-xl font-semibold">
            No responses yet
          </div>
        )}
      </div>
    </div>
  );
};

export default Responses;
