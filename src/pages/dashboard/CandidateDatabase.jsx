import React, { useState, useEffect } from "react";
import CandidateData from "../../components/dashboard/manage-job-post/applicants";
import axios from "axios";
import { useLocation } from "react-router-dom";

const CandidateDatabase = () => {
  const [candidateData, setCandidateData] = useState([]);
  const location = useLocation();
  const jobId = location.state?.jobId;
  console.log("jobId", jobId);
  const [filters, setFilters] = useState({
    remoteOnly: false,
    experience: "",
    salary: "",
    skills: "",
    roleInterest: "",
    city: "",
    status: "", // ⬅️ NEW
  });

  const locationOptions = [
    { value: "Mumbai", label: "Mumbai" },
    { value: "Delhi", label: "Delhi" },
    { value: "Bangalore", label: "Bangalore" },
    { value: "Hyderabad", label: "Hyderabad" },
  ];

  const interestOptions = [
    { value: "Sales", label: "Sales" },
    { value: "Developer", label: "Developer" },
  ];

  const skillOptions = [
    { value: "Figma", label: "Figma" },
    { value: "React", label: "React" },
    { value: "JavaScript", label: "JavaScript" },
    { value: "UI Design", label: "UI Design" },
  ];

  const experienceOptions = [
    { value: "1 - 2 years", label: "1 - 2 years" },
    { value: "2 - 4 years", label: "2 - 4 years" },
  ];

  useEffect(() => {
    const fetchApplicants = async () => {
      try {
        const queryParams = new URLSearchParams();

        const persistRoot = localStorage.getItem("persist:root");
        const parsedRoot = JSON.parse(persistRoot);
        const authData = JSON.parse(parsedRoot.auth); // "auth" itself is a stringified object

        const token = authData.token;
        Object.entries(filters).forEach(([key, value]) => {
          if (value) queryParams.append(key, value);
        });

        const response = await axios.post(
          `${
            import.meta.env.VITE_BASE_URL
          }/job/company/candidatedata?${queryParams.toString()}`,
          {
            jobId,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const { data } = response.data;

        const formattedData = data.map((applicant) => {
          const profile = applicant.profile || {};
          const documents = applicant.documents || [];
          const latestResume = documents.find(
            (doc) => doc.documnetType === "RESUME"
          );
          const preference = applicant.preference || {};
          const jobApplieddoc = applicant.appliedJobs || {};
          return {
            id: applicant.userId,
            firstName: profile.name?.split(" ")[0] || "N/A",
            lastName: profile.name?.split(" ")[1] || "",
            profilePic:
              profile.profilePicture ||
              "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png",
            activelyLooking: preference.activelyLooking || "N/A",
            gender: profile.gender || "N/A",
            city: profile.location || "N/A",
            roleInterest: profile.primaryInterest || "N/A",
            primaryInterest: profile.primaryInterest || "N/A",
            skills: applicant.technicalProfile?.skills || [],
            portfolioLink:
              Object.values(applicant.socialLinks?.projectLink || {})[0] || "",
            experience:
              applicant.workExperiences?.[0]?.workExperiences?.[0]?.title ||
              "Fresher",
            education:
              applicant.education?.[0]?.education?.[0]?.degree ||
              "Not Provided",
            certificates:
              applicant.technicalProfile?.certifications?.[0]?.name || "N/A",
            resume: latestResume?.documentUrl || "Not Uploaded",
            phoneNumber: profile.phoneNumber || "N/A",
            email: profile.email || "N/A",
            jobStatus: jobApplieddoc?.jobStatus || "APPLIED",
          };
        });

        setCandidateData(formattedData);
      } catch (error) {
        console.error("Error fetching applicants", error);
      }
    };

    fetchApplicants();
  }, [filters]);
  if (!jobId) {
    return (
      <div className="text-red-500 font-semibold p-4">
        Job ID is missing. Please navigate from a job post.
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col gap-y-6">
      {/* ----- Status Filter Buttons ----- */}

      {/* ----- Filters Section ----- */}
      <div className="flex justify-between">
        <div className="flex justify-center flex-wrap gap-x-10 gap-y-6">
          <div className="flex gap-x-4">
            {/* ---- Interests ---- */}
            <select
              className="border border-lightgray-100 rounded-[7px] cursor-pointer bg-white-100 py-2 px-4 text-lightgray-text font-semibold text-[12px] font-sans"
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  roleInterest: e.target.value,
                }))
              }>
              <option value="">Interests</option>
              {interestOptions.map((item, idx) => (
                <option key={idx} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>

            {/* ---- Skills ---- */}
            <select
              className="border border-lightgray-100 rounded-[7px] cursor-pointer bg-white-100 py-2 px-4 text-lightgray-text font-semibold text-[12px] font-sans"
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  skills: e.target.value,
                }))
              }>
              <option value="">Skills</option>
              {skillOptions.map((item, idx) => (
                <option key={idx} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>

            {/* ---- Location ---- */}
            <select
              className="border border-lightgray-100 rounded-[7px] cursor-pointer bg-white-100 py-2 px-4 text-lightgray-text font-semibold text-[12px] font-sans"
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  city: e.target.value,
                }))
              }>
              <option value="">Location</option>
              {locationOptions.map((item, idx) => (
                <option key={idx} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>

            {/* ---- Experience ---- */}
            <select
              className="border border-lightgray-100 cursor-pointer rounded-[7px] bg-white-100 py-2 px-4 text-lightgray-text font-semibold text-[12px] font-sans"
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  experience: e.target.value,
                }))
              }>
              <option value="">Experience Level</option>
              {experienceOptions.map((item, idx) => (
                <option key={idx} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
      <div className="flex gap-x-4 mb-4">
        {[
          { label: "ALL CANDIDATES", value: "" },
          { label: "Approved", value: "SHORTLISTED" },
          { label: "Rejected", value: "REJECTED" },
        ].map((item) => (
          <button
            key={item.label}
            onClick={() =>
              setFilters((prev) => ({
                ...prev,
                status: item.value,
              }))
            }
            className={`px-6 py-2 rounded-lg border text-sm font-semibold transition-all duration-200 ${
              filters.status === item.value
                ? "bg-orange-100 text-white-100 border-orange-100"
                : "bg-white-100 text-black-100 border-black-100"
            }`}>
            {item.label}
          </button>
        ))}
      </div>
      {/* ----- Candidate Data Component ----- */}
      <CandidateData data={candidateData} jobId={jobId} />
    </div>
  );
};

export default CandidateDatabase;
