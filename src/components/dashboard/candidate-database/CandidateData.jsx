import React from "react";
import ResponseCard from "../manage-job-post/ResponseCard";

const CandidateData = ({ data }) => {
  const handleCandidate = () => {
    console.log("candidate data : ", data);
  };
  return (
    <div className="w-full bg-white-100 rounded-[20px] py-8 px-8  container-shadow ">
      <div className="flex flex-col gap-y-6 ">
        {data.length > 0 ? (
          data.map((response, idx) => (
            <ResponseCard
              key={idx}
              responseData={response}
              onStatusChange={handleCandidate}
              isCheckResponse={false}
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
