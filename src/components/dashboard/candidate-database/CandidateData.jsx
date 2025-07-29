import React, { useState } from "react";
import axios from "axios";
import ResponseCard from "../manage-job-post/ResponseCard";
import { toast } from "react-hot-toast";

const CandidateData = ({ data, jobId }) => {
  const [activeFilter, setActiveFilter] = useState("REVIEW"); // Default to REVIEW

  const handleCandidate = async (id, newStatus) => {
    try {
      const persistRoot = localStorage.getItem("persist:root");
      const parsedRoot = JSON.parse(persistRoot);
      const authData = JSON.parse(parsedRoot.auth); // "auth" itself is a stringified object

      const token = authData.token;
      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/api/v1/job/applicationStatus`,
        {
          _id: jobId,
          jobStatus: newStatus.toUpperCase(),
          filter: activeFilter.toUpperCase(),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Candidate status updated!");
      window.location.reload();
      console.log("Candidate status updated:", response.data);
    } catch (error) {
      console.error("Error updating status:", error);
      toast.error("Failed to update status");
    }
  };

  const filteredData = data.filter((item) => {
    if (activeFilter === "REVIEW") return item.jobStatus === "APPLIED";
    if (activeFilter === "SHORTLISTED") return item.jobStatus === "SHORTLISTED";
    if (activeFilter === "REJECTED") return item.jobStatus === "REJECTED";
    return true;
  });

  return (
    <div className="w-full bg-white-100 rounded-[20px] py-8 px-8 container-shadow">
      {/* Filter Buttons */}
      <div className="flex gap-x-4 mb-6">
        {["REVIEW", "SHORTLISTED", "REJECTED"].map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-6 py-2 rounded-lg border text-sm font-semibold transition-all duration-200 ${
              activeFilter === filter
                ? "bg-orange-100 text-white-100 border-orange-100"
                : "bg-white-100 text-black-100 border-black-100"
            }`}>
            {filter}
          </button>
        ))}
      </div>

      {/* Candidate List */}
      <div className="flex flex-col gap-y-6">
        {filteredData.length > 0 ? (
          filteredData.map((response, idx) => (
            <ResponseCard
              key={idx}
              responseData={response}
              jobId={jobId}
              onStatusChange={handleCandidate}
            />
          ))
        ) : (
          <div className="h-[300px] flex justify-center items-center text-xl font-semibold">
            No Data found
          </div>
        )}
      </div>
    </div>
  );
};

export default CandidateData;
