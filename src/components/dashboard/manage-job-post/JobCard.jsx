import React, { useState } from "react";
import { GoDotFill } from "react-icons/go";
import { dateFormatter } from "../../../utils/dateFormatter";
import { useNavigate } from "react-router";

const JobCard = ({ jobData, token }) => {
  const navigate = useNavigate();
  console.log("JobCard jobData:", jobData);
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState(null);

  const handleStatusChange = (newStatus) => {
    setSelectedStatus(newStatus);
    setShowConfirm(true);
  };

  const confirmStatusChange = async () => {
    try {
      const response = await fetch(
        "http://localhost:5030/api/v1/job/update-status",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2ODczNTI2YjVlZWE2MWUyNWM2YmYzODMiLCJyb2xlIjoiSk9CU0VFS0VSIiwiaWF0IjoxNzUyNTk3NTE3LCJleHAiOjE3NTI2ODM5MTd9.lrGlAayGYaJQBPdW_q2rxe9i6rV50DsZSjGExcKZlpI"}`,
          },
          body: JSON.stringify({
            jobId: jobData.id,
            jobStatus: selectedStatus,
          }),
        }
      );

      const data = await response.json();
      if (response.ok) {
        alert(`Job status updated to ${selectedStatus}`);
        window.location.reload(); // reload or you can refetch jobs instead
      } else {
        alert(data.message || "Failed to update job status");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong!");
    } finally {
      setShowConfirm(false);
      setSelectedStatus(null);
    }
  };

  const cancelStatusChange = () => {
    setShowConfirm(false);
    setSelectedStatus(null);
  };

  const renderStatusActions = () => {
    if (jobData.status === "REVIEW") return null;

    let options = [];

    if (jobData.status === "ACTIVE") {
      options = ["PAUSED", "DELETED"];
    } else if (jobData.status === "PAUSED") {
      options = ["ACTIVE", "DELETED"];
    }

    return (
      <div className="flex gap-x-2">
        {options.map((status) => (
          <button
            key={status}
            onClick={() => handleStatusChange(status)}
            className="py-1 px-3 bg-gray-200 rounded hover:bg-gray-300 text-sm">
            {status}
          </button>
        ))}
      </div>
    );
  };

  return (
    <div className="border border-lightgray-200 rounded-[10px] py-4 px-4 flex flex-col gap-y-8 justify-between text-lightgray-text-3">
      {/* ----- top part ---- */}
      <div className="flex flex-col gap-y-4">
        {/* ----- top 1 ---- */}
        <div className="flex justify-between">
          {/* ----- left side ---- */}
          <div className="flex flex-col gap-y-1 capitalize">
            <h2 className="text-lg font-semibold text-black-100">
              {jobData.role}
            </h2>

            {/* <div className="flex gap-x-2 items-center">
              <span>{jobData.workMode}</span>
              <p className="flex items-center gap-x-1">
                <span className="text-[10px]">
                  <GoDotFill />
                </span>
                <span>{`${jobData.country}`}</span>
              </p>

              <p className="flex items-center gap-x-1">
                <span className="text-[10px]">
                  <GoDotFill />
                </span>
                <span>{`${jobData.minSalary} - ${jobData.maxSalary} + ${jobData.equity}`}</span>
              </p>
            </div> */}
            <div class="font-sans text-gray-800 p-4">
              <div class="flex flex-wrap items-center justify-start gap-x-8 gap-y-2">
                <div class="flex items-center">
                  <span class="font-bold mr-2">Exp -</span>
                  <span>{jobData.workExperience}</span>
                </div>

                <div class="flex items-center">
                  <span class="font-bold mr-2">Salary:</span>
                  <span>
                    {jobData.minSalary} - {jobData.maxSalary}
                  </span>
                </div>

                <div class="flex items-center">
                  <span class="font-bold mr-2">Equity:</span>
                  <span>{jobData.equity}</span>
                </div>

                <div class="flex items-center">
                  <span class="font-bold mr-2">Work Mode -</span>
                  <span>{jobData.workMode}</span>
                </div>

                <div class="flex items-center">
                  <span class="font-bold mr-2">Work Type -</span>
                  <span>{jobData.workType}</span>
                </div>
              </div>
            </div>
          </div>

          {/* --- right side ---- */}
          <div className="flex gap-x-4 capitalize items-center">
            <span
              className={`text-[15px] text-white-100 py-[2px] px-2 w-max h-max rounded-[16px]
                ${jobData.status === "ACTIVE" ? "bg-green-600" : "bg-red-600"}
              `}>
              {jobData.status}
            </span>
            <span className="text-sm">{dateFormatter(jobData.datePosted)}</span>
          </div>
        </div>

        {/* ----- top 2 ---- */}
        <p>{`Applicants Applied: ${jobData.applicantId.length}`}</p>
      </div>

      {/* ---- bottom part ----- */}
      <div className="flex justify-between items-center">
        {/* ----- left side --- */}
        <div className="flex gap-x-10 font-normal">
          <span>
            {`Published on: ${jobData.datePosted
              .split("-")
              .reverse()
              .join("-")}`}
          </span>
        </div>

        {/* ---- right side ---- */}
        <div className="flex gap-x-6 items-center text-black-100">
          {renderStatusActions()}

          <button
            onClick={() => navigate("/dashboard/candidate-database")}
            className="py-1 px-4 cta-btn font-semibold">
            Find Talent
          </button>

          <button
            onClick={() =>
              navigate(`/dashboard/manage-posted-jobs/${jobData.id}/responses`)
            }
            className="py-1 px-4 cta-btn font-semibold">
            Check Responses
          </button>
        </div>
      </div>

      {/* Confirm popup */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow flex flex-col gap-y-4 w-[300px]">
            <p className="text-center">{`Confirm to change status to ${selectedStatus}?`}</p>
            <div className="flex justify-between">
              <button
                onClick={confirmStatusChange}
                className="bg-green-600 text-white px-4 py-2 rounded">
                Yes
              </button>
              <button
                onClick={cancelStatusChange}
                className="bg-gray-400 text-white px-4 py-2 rounded">
                No
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobCard;
