import React from "react";
import companyData from "../../../data/admin-data/user-management-company.json";
import profileImage from "../../../assets/user.jpg";
import { RiDeleteBinFill } from "react-icons/ri";
import { HiAdjustmentsHorizontal } from "react-icons/hi2";
// Icons
import X from "../../../assets/icons/x.svg";
import facebook from "../../../assets/icons/facebook.svg";
import linkedin from "../../../assets/icons/linkedin.svg";

const CompanyCard = () => {
  return (
    <div className="max-w-[997px] mx-auto p-4 space-y-6">
      <div className="flex justify-between items-center flex-wrap gap-3">
        <h1 className="text-[32px] font-semibold leading-[100%] ">
          Recruiters
        </h1>
        <button className="text-[16px] sm:text-[20px] font-semibold text-[#444648] flex items-center gap-1 leading-none font-urbanist">
          Filter{" "}
          <span className="text-xl">
            <HiAdjustmentsHorizontal />
          </span>
        </button>
      </div>

      {companyData.map((company, idx) => (
        <div key={idx} className="mb-16 ">
          <div className="w-full max-w-[997px] border rounded-[10px] border-[#E7E7F1] bg-white p-8 shadow-sm">
            {/* Personal Info */}
            <div className="mb-8 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <img
                  src={profileImage}
                  alt="Profile"
                  className="w-[69px] h-[69px] rounded-full object-cover"
                />
                <div>
                  <h2 className="text-[20px] font-semibold text-[#000] font-urbanist">
                    {company.personalInfo.name}
                  </h2>
                  <p className="text-[16px] font-semibold text-[#414141] font-urbanist">
                    {company.personalInfo.designation}
                  </p>
                  <p className="text-[16px] font-semibold text-[#414141] font-urbanist">
                    {company.personalInfo.companyName}
                  </p>
                </div>
              </div>

              <button
                className="text-xs font-medium bg-[#F25A29] text-white rounded-md w-[127px] h-[30px] flex items-center justify-center"
                style={{ fontFamily: "Urbanist" }}
              >
                Community profile
              </button>
            </div>

            {/* Info List */}
            <div className="mb-4 space-y-1">
              {[
                ["About Yourself", company.personalInfo.about],
                ["Tagline", company.personalInfo.tagline],
                ["Gender", company.personalInfo.gender],
                ["Email", company.personalInfo.email],
                ["Contact Number", company.personalInfo.contactNumber],
                ["Location", company.personalInfo.location],
                ["Work Experience", company.personalInfo.workExperience],
              ].map(([label, value], index) => (
                <div key={index} className="flex flex-wrap items-center gap-2">
                  <p className="text-[16px] font-semibold text-[#414141] font-urbanist">
                    {label}:
                  </p>
                  <p className="text-[12px] font-medium text-[#727272] font-urbanist">
                    {value}
                  </p>
                </div>
              ))}
            </div>

            {/* Company Overview */}
            <div className="mb-4">
              <h2 className="text-[20px] font-semibold text-[#414141] mb-2 font-urbanist">
                Company Overview
              </h2>
              <p className="text-[13px] text-[#727272] font-medium mb-4 font-urbanist leading-[130%]">
                {company.companyOverview.title}
                <br />
                {company.companyOverview.description}
                <span className="text-blue-600 cursor-pointer ml-1">
                  ---more
                </span>
              </p>

              <div className="flex flex-wrap gap-x-10 gap-y-4 mb-6">
                {company.companyOverview.table.map((row, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 text-[16px] font-semibold text-[#414141] font-urbanist"
                  >
                    <span>{row.label}:</span>
                    <span className="text-[#727272] font-medium">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>

              <h2 className="text-[20px] font-semibold text-[#414141] mb-2 font-urbanist">
                Funding Details
              </h2>
              <p className="text-[13px] text-[#727272] font-medium font-urbanist">
                {company.companyOverview.FundingDetails}
              </p>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3 mt-6 mb-4">
              {[X, linkedin, facebook].map((icon, idx) => (
                <img
                  key={idx}
                  src={icon}
                  alt={`social-icon-${idx}`}
                  className="w-6 h-6 rounded-full cursor-pointer hover:opacity-80"
                />
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 mt-6">
              {company.actions.map((label, idx) => (
                <button
                  key={idx}
                  className="flex items-center justify-center px-4 text-sm font-medium border rounded-md bg-[#F25A29] text-white"
                  style={{
                    height: "35px",
                    borderRadius: "8px",
                    borderWidth: "1px",
                    borderColor: "#F25A29",
                  }}
                >
                  {label}
                </button>
              ))}
              <div className="flex justify-end gap-3 text-[#727272] group-hover:text-[#444648]">
                <span
                  title="Delete"
                  className="cursor-pointer"
                  style={{
                    width: "24px",
                    height: "24px",
                    opacity: 1,
                  }}
                >
                  <RiDeleteBinFill size={22} />
                </span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CompanyCard;
