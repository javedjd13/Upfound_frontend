import React from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";
import ResponseCard from "../manage-job-post/ResponseCard";
import { toast } from "react-hot-toast";

const CandidateData = ({ data, jobId }) => {
  const location = useLocation();
  const pathname = location.pathname;

  const handleCandidate = async (id, newStatus) => {
    console.log("id", id, newStatus);
    let apiUrl = "";
    if (pathname.includes("manage-posted-jobs")) {
      apiUrl = "http://localhost:5030/api/v1/job/applicationStatus";
    } else if (pathname.includes("candidate-database")) {
      apiUrl = "http://localhost:5030/api/v1/job/candidate/applicationStatus";
    } else {
      toast.error("Invalid path: API endpoint not set.");
      return;
    }
    let requestBody = {
      jobId,
      jobStatus: newStatus.toUpperCase(),
    };

    if (pathname.includes("candidate-database")) {
      requestBody.userId = id;
    }
    console.log("requestBody", requestBody);
    try {
      const response = await axios.post(apiUrl, requestBody, {
        headers: {
          Authorization: `Bearer ${"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2ODdlMGE3NDAxM2I3NTEyM2ViNWY5MDQiLCJyb2xlIjoiUkVDUlVJVEVSIiwiaWF0IjoxNzUzMDkwNjc2LCJleHAiOjE3NTMxNzcwNzZ9.7pVxTbOZrAO_v3X1hJLx1OEN3vvmRcfMxvHEGflwNRQ"}`,
        },
      });

      toast.success("Candidate status updated!");
      console.log("Candidate status updated:", response.data);
    } catch (error) {
      console.error("Error updating status:", error);
      toast.error("Failed to update status");
    }
  };

  return (
    <div className="w-full bg-white-100 rounded-[20px] py-8 px-8 container-shadow">
      <div className="flex flex-col gap-y-6">
        {data.length > 0 ? (
          data.map((response, idx) => (
            <ResponseCard
              key={idx}
              responseData={response}
              jobId={jobId}
              onStatusChange={handleCandidate}
            />
          ))
        ) : (
          <div className="h-[300px] flex justify-center items-center text-xl font-semibold">
            No Data foundssss
          </div>
        )}
      </div>
    </div>
  );
};

export default CandidateData;
