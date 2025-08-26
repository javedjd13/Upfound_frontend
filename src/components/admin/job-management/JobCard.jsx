import React, { useEffect, useState } from "react";
import { HiAdjustmentsHorizontal } from "react-icons/hi2";
import { FaChevronCircleDown } from "react-icons/fa";
import { TbShieldCheckFilled } from "react-icons/tb";
import { NavLink, useLocation } from "react-router-dom";
import axios from "axios";
import companyLogo from "../../../assets/company-logo.jpg";

const JobCard = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const statuses = ["ACTIVE", "PAUSED", "DELETED", "REJECTED", "REVIEW"];

  const location = useLocation();
  const { pathname } = location;

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_BASE_URL}/admin/job-management`
        );
        setJobs(res.data.data || []);
      } catch (error) {
        console.error("Error fetching jobs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  // 🔹 Map status to color
  const getStatusColor = (status) => {
    switch (status) {
      case "ACTIVE":
        return "bg-green-600";
      case "PAUSED":
        return "bg-yellow-500";
      case "DELETED":
        return "bg-red-600";
      case "REJECTED":
        return "bg-gray-500";
      case "REVIEW":
        return "bg-blue-500";
      default:
        return "bg-gray-400";
    }
  };

  // 🔹 Update job status API
  const handleStatusChange = async (id, newStatus, index) => {
    try {
      await axios.put(
        `${import.meta.env.VITE_BASE_URL}/admin/posts/${id}/status`,
        {
          status: newStatus,
        }
      );

      // Update UI locally after success
      setJobs((prevJobs) =>
        prevJobs.map((job, i) =>
          i === index ? { ...job, status: newStatus } : job
        )
      );
    } catch (error) {
      console.error("Error updating status:", error);
    } finally {
      setDropdownOpen(null);
    }
  };

  if (loading) {
    return (
      <div className="max-w-full sm:max-w-[997px] mx-auto p-4 text-center">
        <p className="text-gray-500">Loading jobs...</p>
      </div>
    );
  }

  return (
    <div className="max-w-full sm:max-w-[997px] mx-auto p-2 sm:p-4 space-y-6">
      {/* ✅ Dynamic Header */}
      {pathname === "/admin/user-management/founders-recruiters/jobs" ? (
        <h1 className="text-[20px] sm:text-[28px] lg:text-[32px] font-semibold font-urbanist">
          Jobs Posted by Founder
        </h1>
      ) : pathname === "/admin/job-management" ? (
        <div className="flex flex-wrap justify-between items-center gap-2 sm:gap-3">
          <h1 className="text-[20px] sm:text-[28px] lg:text-[32px] font-semibold font-urbanist">
            Job Management
          </h1>
          <button className="text-[14px] sm:text-[18px] lg:text-[20px] font-semibold text-[#444648] flex items-center gap-1 font-urbanist">
            Filter
            <HiAdjustmentsHorizontal className="text-lg sm:text-xl" />
          </button>
        </div>
      ) : null}

      {/* Job List */}
      {jobs.map((job, index) => (
        <div
          key={index}
          className="bg-white rounded-[8px] sm:rounded-[10px] shadow-md p-3 sm:p-6 space-y-4 sm:space-y-6">
          {/* Header Info */}
          <div className="flex sm:flex-row justify-between items-start sm:items-center gap-4">
            {/* Company Info */}
            <div className="flex items-start sm:items-center gap-3 sm:gap-4">
              <img
                src={job.logo || companyLogo}
                alt={job.companyName}
                className="w-12 h-12 sm:w-[69px] sm:h-[69px] rounded-full object-cover"
              />
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="font-semibold text-[14px] sm:text-[20px] leading-none font-urbanist whitespace-nowrap">
                    {job.companyName}
                  </h2>
                  {job.isVerified && (
                    <TbShieldCheckFilled className="text-[#F25A29] text-base sm:text-xl" />
                  )}
                </div>
                <p className="text-[10px] sm:text-[16px] text-[#8C8C8C] font-medium">
                  {job.companyType}
                </p>
              </div>
            </div>

            {/* Status Dropdown */}
            <div className="relative self-start sm:self-auto">
              <button
                onClick={() =>
                  setDropdownOpen(dropdownOpen === index ? null : index)
                }
                className={`${getStatusColor(
                  job.status
                )} text-white text-[12px] sm:text-sm px-3 py-1 rounded-md flex items-center gap-1`}>
                {job.status}
                <FaChevronCircleDown className="w-4 h-4 text-white" />
              </button>

              {dropdownOpen === index && (
                <div className="absolute right-0 mt-2 w-24 sm:w-32 bg-white shadow-lg rounded-md text-xs sm:text-sm z-10">
                  {statuses.map((s, i) => (
                    <div
                      key={i}
                      className="px-2 sm:px-3 py-1 hover:bg-gray-100 cursor-pointer whitespace-nowrap"
                      onClick={() =>
                        handleStatusChange(job.id, s.toUpperCase(), index)
                      }>
                      {s}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-[10px] sm:text-[20px] font-semibold text-[#414141] mb-1 font-urbanist">
              Job Description
            </h3>
            <p className="text-[12px] sm:text-[14px] font-medium text-[#727272] leading-[18px] font-urbanist">
              {job.jobDescription || "No description provided"}
            </p>

            {/* Info List */}
            <div className="mt-4 space-y-1 text-[8px] sm:text-sm font-urbanist text-[#727272]">
              <p>
                <strong>Job Title:</strong> {job.jobTitle}
              </p>
              <p>
                <strong>Experience:</strong> {job.experience}
              </p>
              <p>
                <strong>Location:</strong> {job.location}
              </p>
              <p>
                <strong>Type:</strong> {job.positionType}
              </p>
              <p>
                <strong>Work Mode:</strong> {job.workMode}
              </p>
              <p>
                <strong>Salary:</strong> {job.salary}
              </p>
              <p>
                <strong>Skills:</strong> {job.skills?.join(", ")}
              </p>
              <p>
                <strong>Website:</strong>{" "}
                <a
                  href={`https://${job.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0900FF] hover:underline">
                  {job.website}
                </a>
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex sm:flex-row sm:justify-end justify-end gap-2 mt-4">
            <button className="bg-[#F25A29] flex justify-center text-white w-[23px] h-[11px] sm:w-[120px] sm:h-[36px] rounded-md text-[6px] sm:text-sm font-medium font-urbanist">
              Edit
            </button>

            <NavLink
              to="applied-candidates"
              className="bg-[#F25A29] text-white w-[55px] h-[11px] sm:w-[120px] sm:h-[36px] rounded-md text-[6px] sm:text-sm font-medium font-urbanist flex items-center justify-center">
              Check Responses
            </NavLink>
          </div>
        </div>
      ))}
    </div>
  );
};

export default JobCard;
