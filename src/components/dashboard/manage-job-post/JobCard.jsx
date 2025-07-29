import React, { useState } from "react";
import { dateFormatter } from "../../../utils/dateFormatter";
import { useNavigate } from "react-router";
import { toast } from "react-hot-toast";
const JobCard = ({ jobData }) => {
  const navigate = useNavigate();
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState("");
  const persistRoot = localStorage.getItem("persist:root");
  const parsedRoot = JSON.parse(persistRoot);
  const authData = JSON.parse(parsedRoot.auth); // "auth" itself is a stringified object

  const token = authData.token;
  const handleStatusSelect = (e) => {
    const newStatus = e.target.value;
    if (newStatus !== "") {
      setSelectedStatus(newStatus);
      setShowConfirm(true);
    }
  };
  const [currentStatus, setCurrentStatus] = useState(jobData.status);

  const confirmStatusChange = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_BASE_URL}job/update-status`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            jobId: jobData.id,
            jobStatus: selectedStatus,
          }),
        }
      );

      const data = await response.json();
      if (response.ok) {
        toast.success(`Job status updated to ${selectedStatus}`);
        setCurrentStatus(selectedStatus); // ✅ update local UI
      } else {
        toast.error(data.message || "Failed to update job status");
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong!");
    } finally {
      setShowConfirm(false);
      setSelectedStatus("");
    }
  };

  const cancelStatusChange = () => {
    setShowConfirm(false);
    setSelectedStatus("");
  };

  const renderStatusDropdown = () => {
    if (jobData.status === "REVIEW" || jobData.status === "DELETED") {
      return;
    }

    let options = [];

    if (jobData.status === "ACTIVE") {
      options = ["", "PAUSED", "DELETED"];
    } else if (jobData.status === "PAUSED") {
      options = ["", "ACTIVE", "DELETED"];
    }

    return (
      <select
        value=""
        onChange={handleStatusSelect}
        className="border rounded px-2 py-1 text-sm bg-white">
        {options.map((status) => (
          <option key={status} value={status} disabled={status === ""}>
            {status === "" ? "Change Status" : status}
          </option>
        ))}
      </select>
    );
  };

  return (
    <div className="border border-lightgray-200 rounded-[10px] py-4 px-4 flex flex-col gap-y-8 justify-between text-lightgray-text-3">
      {/* Top Part */}
      <div className="flex flex-col gap-y-4">
        <div className="flex justify-between">
          {/* Left Info */}
          <div className="flex flex-col gap-y-1 capitalize">
            <h2 className="text-lg font-semibold text-black-100">
              {jobData.role}
            </h2>

            <div className="font-sans text-gray-800">
              <div className="flex flex-wrap items-center justify-start gap-x-8 gap-y-2">
                <div className="flex items-center">
                  <span className="font-bold mr-2">Exp -</span>
                  <span>{jobData.workExperience}</span>
                </div>

                <div className="flex items-center">
                  <span className="font-bold mr-2">Salary:</span>
                  <span>
                    {jobData.minSalary} - {jobData.maxSalary}
                  </span>
                </div>

                <div className="flex items-center">
                  <span className="font-bold mr-2">Equity:</span>
                  <span>{jobData.equity}</span>
                </div>

                <div className="flex items-center">
                  <span className="font-bold mr-2">Work Mode -</span>
                  <span>{jobData.workMode}</span>
                </div>

                <div className="flex items-center">
                  <span className="font-bold mr-2">Work Type -</span>
                  <span>{jobData.workType}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Info */}
          <div className="flex flex-col gap-1 items-end">
            <span
              className={`text-[15px] text-white py-[2px] px-2 rounded-[16px] w-max
    ${
      currentStatus === "ACTIVE"
        ? "bg-green-600"
        : currentStatus === "PAUSED"
        ? "bg-yellow-600"
        : "bg-red-600"
    }`}>
              {currentStatus}
            </span>

            <span className="text-sm">{dateFormatter(jobData.datePosted)}</span>
          </div>
        </div>

        <p>{`Applicants Applied: ${jobData?.applicantId?.length || 0}`}</p>
      </div>

      {/* Bottom Part */}
      <div className="flex justify-between items-center">
        <div className="flex gap-x-10 font-normal">
          <span>
            {`Published on: ${jobData.datePosted
              .split("-")
              .reverse()
              .join("-")}`}
          </span>
        </div>

        <div className="flex gap-x-6 items-center text-black-100">
          {/* ✅ Dropdown Selector */}
          {renderStatusDropdown()}

          <button
            onClick={() =>
              navigate("/dashboard/candidate-database", {
                state: { jobId: jobData.id }, // replace with actual jobId variable
              })
            }
            className="py-1 px-4 cta-btn font-semibold">
            Find Talent
          </button>

          <button
            onClick={() =>
              navigate("/dashboard/manage-posted-jobs/responses", {
                state: { applicantIds: jobData.applicantId },
              })
            }
            className="py-1 px-4 cta-btn font-semibold">
            Check Responses
          </button>
        </div>
      </div>

      {/* Confirm Modal */}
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
