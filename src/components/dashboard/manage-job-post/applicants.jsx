import React from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";
import ResponseCard from "../manage-job-post/ResponseCard";
import { toast } from "react-hot-toast";

const CandidateData = ({ data, jobId }) => {
  const location = useLocation();
  const pathname = location.pathname;
  const persistRoot = localStorage.getItem("persist:root");
  const parsedRoot = JSON.parse(persistRoot);
  const authData = JSON.parse(parsedRoot.auth); // "auth" itself is a stringified object

  const token = authData.token;
  const handleCandidate = async (id, newStatus) => {
    console.log("id", id, newStatus);
    let apiUrl = "";
    if (pathname.includes("manage-posted-jobs")) {
      apiUrl = `${import.meta.env.VITE_BASE_URL}job/applicationStatus`;
    } else if (pathname.includes("candidate-database")) {
      apiUrl = `${
        import.meta.env.VITE_BASE_URL
      }job/candidate/applicationStatus`;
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
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success("Candidate status updated!");
      window.location.reload();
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
