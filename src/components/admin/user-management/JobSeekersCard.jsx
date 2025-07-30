import React from "react";
import jobSeekers from "../../../data/admin-data/user-management-jobSeekers.json";
import profileImage from "../../../assets/user.jpg";
import { HiAdjustmentsHorizontal } from "react-icons/hi2";

const InfoSection = ({ label, value }) => (
  <div className="flex flex-wrap items-center gap-2">
    <p className="text-[16px] font-semibold text-[#414141] min-w-max font-urbanist">
      {label}:
    </p>
    <div className="text-[12px] font-medium text-[#727272] font-urbanist">
      {value}
    </div>
  </div>
);

const JobSeekerCard = () => (
  <div className="max-w-[997px] mx-auto p-4 space-y-6">
    <div className="flex justify-between items-center flex-wrap gap-3">
      <h1 className="text-[32px] font-semibold leading-[100%] font-urbanist">
        Job Seekers
      </h1>
      <button className="text-[16px] sm:text-[20px] font-semibold text-[#444648] flex items-center gap-1 leading-none font-urbanist">
        Filter
        <span className="text-xl">
          <HiAdjustmentsHorizontal />
        </span>
      </button>
    </div>
    {jobSeekers.map((seeker) => (
      <div
        key={seeker.id}
        className="bg-white rounded-[10px] overflow-hidden shadow-md p-6 space-y-6"
      >
        {/* Header */}
        <div className="flex justify-between items-start">
          {/* Left section */}
          <div className="flex items-start gap-4">
            <img
              src={profileImage}
              alt={seeker.name}
              className="w-[69px] h-[69px] rounded-full object-cover"
            />
            <div className="mt-1">
              <div className="flex items-center gap-2">
                <h2 className="font-semibold text-[20px] leading-none font-urbanist">
                  {seeker.name}
                </h2>
                {seeker.openToWork && (
                  <span className="text-[#F25A29] text-[14px] px-2 py-[2px] rounded-md h-[22px] font-urbanist">
                    Open to work
                  </span>
                )}
              </div>
              <p className="text-[16px] text-[#8C8C8C] font-medium mt-1 leading-none font-urbanist">
                {seeker.gender} - {seeker.experience} - {seeker.location}
              </p>
            </div>
          </div>
          {/* Right section */}
          <div className="flex flex-col items-end gap-2">
            <div className="flex items-center gap-2">
              <span className="text-[#2FCB00] text-[18px] font-semibold font-urbanist">
                {seeker.aiFitScore}%
              </span>
              <span className="text-[#727272] text-[18px] font-semibold font-urbanist">
                AI Fit Score
              </span>
            </div>
            <button className="flex items-center justify-center text-white text-xs font-medium bg-[#F25A29] rounded-md w-[127px] h-[30px] font-urbanist">
              Community profile
            </button>
          </div>
        </div>
        {/* Role Expectation */}
        <div>
          <h3 className="text-[20px] font-semibold text-[#414141] mb-1 font-urbanist">
            What are you looking for in this role
          </h3>
          <p className="text-[13px] font-medium text-[#727272] leading-[18px] font-urbanist">
            {seeker.lookingFor}
          </p>
        </div>
        {/* Info Sections */}
        <div className="flex flex-col justify-between h-full">
          <div className="space-y-3">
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
          {/* Action Buttons at Bottom */}
          <div className="flex justify-end gap-3 mt-4">
            {["Reset password", "Deactivate", "Delete"].map((label, idx) => (
              <button
                key={idx}
                className="text-xs font-medium px-3 py-1 border rounded-md bg-[#F25A29] text-white"
                style={{ border: "1px solid #F25A29", height: "24px" }}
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

export default JobSeekerCard;
