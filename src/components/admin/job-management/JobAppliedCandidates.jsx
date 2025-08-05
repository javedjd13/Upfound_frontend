import React from "react";
import jobSeekers from "../../../data/admin-data/user-management-jobSeekers.json";
import profileImage from "../../../assets/user.png";
import { HiAdjustmentsHorizontal } from "react-icons/hi2";

const InfoSection = ({ label, value }) => (
  <div className="flex  items-center gap-1 sm:gap-2">
    <p className="text-[9px] sm:text-[16px] font-semibold text-[#414141] min-w-max font-urbanist">
      {label}:
    </p>
    <div className="text-[6px] sm:text-[12px] font-medium text-[#727272] font-urbanist">
      {value}
    </div>
  </div>
);

const JobAppliedCandidates = () => (
  <div className="max-w-full sm:max-w-[997px] mx-auto p-2 sm:p-4 space-y-4 sm:space-y-6">
    {/* Header */}
    <div className="flex justify-between items-center flex-wrap gap-2 sm:gap-3">
      <h1 className="text-[24px] sm:text-[28px] lg:text-[32px] font-semibold leading-tight font-urbanist">
        Applied Candidates
      </h1>
      <button className="text-[14px] sm:text-[18px] lg:text-[20px] font-semibold text-[#444648] flex items-center gap-1 leading-none font-urbanist">
        Filter
        <span className="text-base sm:text-xl">
          <HiAdjustmentsHorizontal />
        </span>
      </button>
    </div>

    {/* Cards */}
    {jobSeekers.map((seeker) => (
      <div
        key={seeker.id}
        className="bg-white rounded-[8px] sm:rounded-[10px] overflow-hidden shadow-md p-3 sm:p-6 space-y-4 sm:space-y-6"
      >
        {/* Top section */}
        <div className="flex sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-6">
          {/* Left */}
          <div className="flex items-start gap-3 sm:gap-4">
            <img
              src={profileImage}
              alt={seeker.name}
              className="w-[24px] h-[24px] sm:w-[69px] sm:h-[69px] rounded-full object-cover"
            />
            <div className="mt-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="font-semibold text-[9px] sm:text-[20px] leading-none font-urbanist">
                  {seeker.name}
                </h2>
              </div>
              <p className="text-[9px] sm:text-[16px] text-[#8C8C8C] font-medium mt-1 leading-none font-urbanist">
                {seeker.gender} - {seeker.experience} - {seeker.location}
              </p>
            </div>
          </div>
          {/* Right */}
          <div className="flex items-end gap-1 sm:gap-2">
            <div className="flex items-center gap-1 sm:gap-2">
              <span className="text-[#2FCB00] text-[9px] sm:text-[18px] font-semibold font-urbanist">
                {seeker.aiFitScore}%
              </span>
              <span className="text-[#727272] text-[9px] sm:text-[18px] font-semibold font-urbanist">
                AI Fit Score
              </span>
            </div>
          </div>
        </div>

        {/* Looking For */}
        <div>
          <h3 className="text-[9px] sm:text-[20px] font-semibold text-[#414141]  font-urbanist">
            What are you looking for in this role
          </h3>
          <p className="text-[6px] sm:text-[13px] font-medium text-[#727272] leading-[10px] sm:leading-[18px] font-urbanist">
            {seeker.lookingFor}
          </p>
        </div>

        {/* Info sections */}
        <div className="flex flex-col justify-between h-full">
          <div className="space-y-1 sm:space-y-3">
            <InfoSection
              label="Primary Interests"
              value={seeker.primaryInterests.join(", ")}
            />
            <InfoSection label="Skills" value={seeker.skills.join(", ")} />
            <InfoSection
              label="Portfolio Link"
              value={
                <a
                  href={seeker.portfolioLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all "
                >
                  {seeker.portfolioLink}
                </a>
              }
            />
            <InfoSection
              label="Work Experience"
              value={seeker.workExperience}
            />
            <InfoSection label="Education" value={seeker.education} />
            <InfoSection
              label="Additional Certificates"
              value={seeker.additionalCertificates}
            />
            <InfoSection label="Resume" value={seeker.resume} />
            <InfoSection
              label="Contact Information"
              value={`${seeker.contact.phone} | ${seeker.contact.email}`}
            />
            <InfoSection
              label="Applied Job roles"
              value={seeker.appliedJobRoles.join(", ")}
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-2 sm:gap-3 mt-4">
            {["Reset password", "Deactivate", "Delete"].map((label, idx) => (
              <button
                key={idx}
                className="flex items-center justify-center text-[6px] sm:text-xs font-medium w-[57px] sm:min-w-[100px] h-[14px] sm:h-[30px] rounded-[7px] sm:rounded-md px-1 sm:px-3 py-1 border bg-[#F25A29] text-white font-urbanist"
                style={{ border: "1px solid #F25A29" }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    ))}
  </div>
);

export default JobAppliedCandidates;
