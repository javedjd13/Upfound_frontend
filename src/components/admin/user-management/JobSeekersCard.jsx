import React from "react";
import jobSeekers from "../../../data/admin-data/user-management-jobSeekers.json";
import profileImage from "../../../assets/user.jpg"; // Assuming you have a default profile image

const JobSeekerCard = () => {
  return (
    <div className="max-w-[997px] mx-auto p-4 space-y-6">
      <h1 className="text-[32px] font-semibold leading-[100%] mb-6">Job Seekers</h1>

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
                src={profileImage || "https://via.placeholder.com/69"}
                className="w-[69px] h-[69px] rounded-full object-cover"
              />
              <div className="mt-1">
                <div className="flex items-center gap-2">
                  <h2
                    className="font-semibold text-[20px] leading-none"
                    style={{ fontFamily: "Urbanist" }}
                  >
                    {seeker.name}
                  </h2>
                  {seeker.openToWork && (
                    <span className="text-[#F25A29] text-[14px] px-2 py-[2px] rounded-md h-[22px]">
                      Open to work
                    </span>
                  )}
                </div>
                <p
                  className="text-[16px] text-[#8C8C8C] font-medium mt-1 leading-none"
                  style={{ fontFamily: "Urbanist" }}
                >
                  {seeker.gender} - {seeker.experience} - {seeker.location}
                </p>
              </div>
            </div>

            {/* Right section */}
            <div className="flex flex-col items-end gap-2">
              <div className="flex items-center gap-2">
                <span
                  className="text-[#2FCB00] text-[18px] font-semibold"
                  style={{ fontFamily: "Urbanist" }}
                >
                  {seeker.aiFitScore}%
                </span>
                <span
                  className="text-[#727272] text-[18px] font-semibold"
                  style={{ fontFamily: "Urbanist" }}
                >
                  AI Fit Score
                </span>
              </div>
              <button
                className="flex items-center justify-center text-white text-xs font-medium bg-[#F25A29] rounded-md w-[127px] h-[30px]"
                style={{ fontFamily: "Urbanist" }}
              >
                Community profile
              </button>
            </div>
          </div>

          {/* Role Expectation */}
          <div>
            <h3
              className="text-[20px] font-semibold text-[#414141] mb-1"
              style={{ fontFamily: "Urbanist" }}
            >
              What are you looking for in this role
            </h3>
            <p
              className="text-[13px] font-medium text-[#727272] leading-[18px]"
              style={{ fontFamily: "Urbanist" }}
            >
              {seeker.lookingFor}
            </p>
          </div>

          <div className="flex flex-col justify-between h-full ">
            {/* Info Sections */}
            <div className="space-y-3">
              {[
                ["Primary Interests", seeker.primaryInterests.join(", ")],
                ["Skills", seeker.skills.join(", ")],
                [
                  "Portfolio Link",
                  <a
                    href={seeker.portfolioLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="  break-all"
                  >
                    {seeker.portfolioLink}
                  </a>,
                ],
                ["Work Experience", seeker.workExperience],
                ["Education", seeker.education],
                ["Additional Certificates", seeker.additionalCertificates],
                ["Resume", seeker.resume],
                [
                  "Contact Information",
                  `${seeker.contact.phone} | ${seeker.contact.email}`,
                ],
                ["Applied Job roles", seeker.appliedJobRoles.join(", ")],
              ].map(([label, value], index) => (
                <div key={index} className="flex flex-wrap items-center gap-2">
                  <p
                    className="text-[16px] font-semibold text-[#414141] min-w-max"
                    style={{ fontFamily: "Urbanist" }}
                  >
                    {label}:
                  </p>
                  <div
                    className="text-[12px] font-medium text-[#727272]"
                    style={{ fontFamily: "Urbanist" }}
                  >
                    {value}
                  </div>
                </div>
              ))}
            </div>

            {/* Action Buttons at Bottom */}
            <div className="flex justify-end gap-3 ">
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
};

export default JobSeekerCard;
