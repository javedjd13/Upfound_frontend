import React, { useEffect, useState } from "react";
import profileImage from "../../../../assets/user.jpg";
import { RiDeleteBinFill } from "react-icons/ri";
import { HiAdjustmentsHorizontal } from "react-icons/hi2";

// Icons
import X from "../../../../assets/icons/x.svg";
import facebook from "../../../../assets/icons/facebook.svg";
import linkedin from "../../../../assets/icons/linkedin.svg";
import axios from "axios";

const CompanyCard = () => {
  const [recruiters, setRecruiters] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecruiters = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_BASE_URL}/admin/recruiters`
        );
        setRecruiters(res.data.data || []);
      } catch (error) {
        console.error("Error fetching recruiters:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecruiters();
  }, []);

  if (loading) {
    return (
      <div className="max-w-full sm:max-w-[997px] mx-auto p-4 text-center">
        <p className="text-gray-500">Loading recruiters...</p>
      </div>
    );
  }

  return (
    <div className="max-w-full sm:max-w-[997px] mx-auto p-2 sm:p-4 space-y-4 sm:space-y-6">
      <div className="flex justify-between items-center flex-wrap gap-2 sm:gap-3">
        <h1 className="text-[20px] sm:text-[32px] font-semibold leading-[100%] font-urbanist">
          Recruiters
        </h1>
        <button className="text-[14px] sm:text-[20px] font-semibold text-[#444648] flex items-center gap-1 leading-none font-urbanist">
          Filter
          <span className="text-base sm:text-xl">
            <HiAdjustmentsHorizontal />
          </span>
        </button>
      </div>

      {recruiters.map((recruiter, idx) => (
        <div key={idx} className="mb-8 sm:mb-16">
          <div className="w-full border rounded-[8px] sm:rounded-[10px] border-[#E7E7F1] bg-white p-4 sm:p-8 shadow-sm">
            {/* Personal Info */}
            <div className="mb-4 sm:mb-8 flex sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3 sm:gap-4">
                <img
                  src={recruiter.profilePicture || profileImage}
                  alt="Profile"
                  className="w-[24px] h-[24px] sm:w-[69px] sm:h-[69px] rounded-full object-cover"
                />
                <div>
                  <h2 className="text-[9px] sm:text-[20px] font-semibold text-[#000] font-urbanist">
                    {recruiter.name || "N/A"}
                  </h2>
                  <p className="text-[9px] sm:text-[16px] font-semibold text-[#414141] font-urbanist">
                    {recruiter.designation || "N/A"}
                  </p>
                  <p className="text-[9px] sm:text-[16px] font-semibold text-[#414141] font-urbanist">
                    {recruiter.companyName || "N/A"}
                  </p>
                </div>
              </div>
              <button className="text-[6px] sm:text-xs font-medium bg-[#F25A29] text-white rounded-[7px] sm:rounded-md w-[57px] sm:w-[127px] h-[14px] sm:h-[30px] flex items-center justify-center font-urbanist">
                Community profile
              </button>
            </div>
            {/* Info List */}
            <div className="mb-2 sm:mb-4 sm:space-y-1">
              {[
                ["About Company", recruiter.aboutCompany],
                ["Tagline", recruiter.tagline],
                ["Gender", recruiter?.gender],
                ["Email", recruiter.emailId],
                ["Contact Number", recruiter.phoneNumber],
                ["Location", recruiter.location],
                [
                  "Work Experience",
                  recruiter.workExperiences?.length
                    ? recruiter.workExperiences
                        .map(
                          (exp) =>
                            `${exp.title || "N/A"} at ${
                              exp.company || "N/A"
                            } (${exp.startYear || "N/A"} - ${
                              exp.endYear || "Present"
                            })`
                        )
                        .join(", ")
                    : "N/A",
                ],
              ].map(([label, value], index) => (
                <div key={index} className="flex flex-wrap items-center gap-2">
                  <p className="text-[9px] sm:text-[16px] font-semibold text-[#414141] font-urbanist">
                    {label}:
                  </p>
                  <p className="text-[6px] sm:text-[12px] font-medium text-[#727272] font-urbanist">
                    {value || "N/A"}
                  </p>
                </div>
              ))}
            </div>
            {/* Company Overview */}{" "}
            <div className="mb-4">
              {" "}
              <h2 className="text-[9px] sm:text-[20px] font-semibold text-[#414141] sm:mb-2 font-urbanist">
                {" "}
                Company Overview{" "}
              </h2>{" "}
              <p className="text-[6px] sm:text-[13px] text-[#727272] font-medium mb-2 sm:mb-4 font-urbanist leading-[8px] sm:leading-[130%]">
                {" "}
                {recruiter?.companyOverview?.title} <br />{" "}
                {recruiter?.companyOverview?.description}{" "}
                <span className="text-blue-600 cursor-pointer ml-1">
                  {" "}
                  ---more{" "}
                </span>{" "}
              </p>{" "}
              <div className="flex flex-wrap gap-x-4 sm:gap-x-10 gap-y-1 sm:gap-y-4 mb-2 sm:mb-6">
                {" "}
                {recruiter?.companyOverview?.table.map((row, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-1 sm:gap-2 text-[9px] sm:text-[16px] font-semibold text-[#414141] font-urbanist">
                    {" "}
                    <span>{row.label}:</span>{" "}
                    <span className="text-[#727272] font-medium">
                      {" "}
                      {row.value}{" "}
                    </span>{" "}
                  </div>
                ))}{" "}
              </div>{" "}
              <h2 className="text-[9px] sm:text-[20px] font-semibold text-[#414141] mb-0.5 sm:mb-2 font-urbanist">
                {" "}
                Funding Details{" "}
              </h2>{" "}
              <p className="text-[6px] sm:text-[13px] text-[#727272] font-medium font-urbanist">
                {" "}
                {recruiter?.companyOverview?.FundingDetails ||
                  "No funding details available."}{" "}
              </p>{" "}
            </div>
            {/* Social Icons */}
            <div className="flex items-center gap-2 sm:gap-3 mt-2 sm:mt-6 mb-2">
              {[X, linkedin, facebook].map((icon, idx) => (
                <img
                  key={idx}
                  src={icon}
                  alt={`social-icon-${idx}`}
                  className="w-4 h-4 sm:w-6 sm:h-6 rounded-full cursor-pointer hover:opacity-80"
                />
              ))}
            </div>
            {/* Action Buttons */}
            <div className="flex justify-end gap-2 sm:gap-3 mt-2 sm:mt-6">
              {["Reset Password", "Jobs", "Verify"].map((label, idx) => (
                <button
                  key={idx}
                  className="flex items-center justify-center text-[6px] sm:text-xs font-medium w-[57px] sm:min-w-[100px] h-[14px] sm:h-[30px] rounded-[7px] sm:rounded-md px-1 sm:px-3 py-1 border bg-[#F25A29] text-white font-urbanist"
                  style={{ border: "1px solid #F25A29" }}>
                  {" "}
                  {label}{" "}
                </button>
              ))}
              <span
                title="Delete"
                className="cursor-pointer text-[#727272] hover:text-[#444648]"
                style={{
                  width: "24px",
                  height: "24px",
                  opacity: 1,
                }}>
                <RiDeleteBinFill
                  className="block sm:hidden"
                  size={8.25} // Mobile
                />
                <RiDeleteBinFill
                  className="hidden sm:block"
                  size={22} // Desktop
                />
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CompanyCard;
