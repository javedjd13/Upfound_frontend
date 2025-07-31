import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import jobData from "../../data/admin-data/jobData.json";
import { TbShieldCheckFilled } from "react-icons/tb";
import { HiAdjustmentsHorizontal } from "react-icons/hi2";
import { FaChevronCircleDown } from "react-icons/fa";
import companyLogo from "../../assets/company-logo.jpg"; // Placeholder for company logo

const JobCard = () => {
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const statuses = ["Active", "Pause", "Delete", "Reject"];

  return (
    <div className="max-w-[997px] mx-auto p-4 space-y-6">
      <div className="flex justify-between items-center flex-wrap gap-3">
        <h1 className="text-[32px] font-semibold leading-[100%] font-urbanist">
          Job Management
        </h1>
        <button className="text-[16px] sm:text-[20px] font-semibold text-[#444648] flex items-center gap-1 leading-none font-urbanist">
          Filter
          <span className="text-xl">
            <HiAdjustmentsHorizontal />
          </span>
        </button>
      </div>

      {jobData.map((job, index) => (
        <div
          key={index}
          className="bg-white rounded-[10px] overflow-hidden shadow-md p-6 space-y-6"
        >
          {/* Header */}
          <div className="flex flex-wrap justify-between items-start gap-4">
            {/* Left: Logo + Company Info */}
            <div className="flex items-start gap-4">
              <img
                src={companyLogo || "/placeholder-logo.png"}
                alt="Company Logo"
                className="w-[69px] h-[69px] rounded-full object-cover"
              />
              <div className="mt-1">
                <div className="flex items-center gap-2">
                  <h2 className="font-semibold text-[20px] leading-none font-urbanist">
                    {job.companyName}
                  </h2>
                  {job.isVerified && (
                    <TbShieldCheckFilled className="text-[#F25A29] text-[20px]" />
                  )}
                </div>
                <p className="text-[16px] text-[#8C8C8C] font-medium mt-1 leading-none font-urbanist">
                  {job.companyType}
                </p>
              </div>
            </div>

            {/* Middle: Founders + Team Members */}
            <div className="text-left space-y-1">
              <p className="text-sm font-medium text-[#8C8C8C]">
                <strong className="text-[#414141E0]">Founders:</strong>{" "}
                {job.founders}
              </p>
              <p className="text-sm font-medium text-[#8C8C8C]">
                <strong className="text-[#414141E0]">Team members:</strong>{" "}
                {job.teamMembers}
              </p>
            </div>

            {/* Right: Status Dropdown */}
            <div className="relative">
              <button
                onClick={() =>
                  setDropdownOpen(dropdownOpen === index ? null : index)
                }
                className="bg-[#009F3E] text-white px-3 py-1 rounded-md text-sm flex items-center gap-2"
              >
                {job.status}
                <FaChevronCircleDown className="w-4 h-4 text-[#31A961] bg-[#FFFFFF] rounded-full" />
              </button>

              {dropdownOpen === index && (
                <div className="absolute right-0 mt-2 w-32 bg-white shadow-lg rounded-md text-sm z-10">
                  {statuses.map((s, i) => (
                    <div
                      key={i}
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                      onClick={() => {
                        job.status = s;
                        setDropdownOpen(null);
                      }}
                    >
                      {s}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-[20px] font-semibold text-[#414141] mb-1 font-urbanist">
              Job Description
            </h3>
            <p className="text-[13px] font-medium text-[#727272] leading-[18px] font-urbanist">
              We're seeking a highly skilled {job.jobTitle} to join our team.
              Responsible for crafting intuitive and visually appealing digital
              experiences that drive engagement and conversion. You'll work
              closely with our development team, product managers, and
              stakeholders to design and implement user interfaces that meet our
              users’ needs. Your expertise in user-centered design principles,
              human-computer interaction, and visual design will help us create
              products that are both functional and beautiful.
            </p>

            <div className="mt-4 text-sm text-[#727272] space-y-1 font-urbanist">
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
                <strong>Type of position:</strong> {job.positionType}
              </p>
              <p>
                <strong>Work Mode:</strong> {job.workMode}
              </p>
              <p>
                <strong>Salary:</strong> {job.salary}
              </p>
              <p>
                <strong>Skills:</strong> {job.skills.join(", ")}
              </p>
              <p>
                <strong>Website:</strong>{" "}
                <a
                  href={`https://${job.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0900FF] "
                >
                  {job.website}
                </a>
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end mt-4">
            <div className="flex gap-2">
              <button className="bg-[#F25A29] text-white px-4 py-1 rounded-md text-xs font-medium font-urbanist">
                Edit
              </button>
              <NavLink
              to={'applied-candidates'}
               className="bg-[#F25A29] text-white px-4 py-1 rounded-md text-xs font-medium font-urbanist">
                Check Responses
              </NavLink>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default JobCard;
