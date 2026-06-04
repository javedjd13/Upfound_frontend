import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import CandidateData from "../../components/dashboard/candidate-database/CandidateData";

const JobApplicantsRecruiter = () => {
  const location = useLocation();
  const applicantIds = location.state?.applicantIds || [];

  const [candidateData, setCandidateData] = useState([]);
  const persistRoot = localStorage.getItem("persist:root");
  const parsedRoot = JSON.parse(persistRoot);
  const authData = JSON.parse(parsedRoot.auth); // "auth" itself is a stringified object

  const token = authData.token;
  useEffect(() => {
    const fetchApplicants = async () => {
      try {
        const response = await axios.post(
          `${import.meta.env.VITE_BASE_URL}/job/company/jobapplicants`,
          { ids: applicantIds },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const { data } = response.data;
        console.log("=====================", data);
        const formattedData = data.map((applicant) => {
          console;
          const profile = applicant.profile || {};
          const documents = applicant.documents || [];
          const latestResume = documents.find(
            (doc) => doc.documnetType === "RESUME"
          );
          const jobApplieddoc = applicant.appliedJobs[0] || {};
          console.log("@@@@@@=-----------------", jobApplieddoc?.jobStatus);
          return {
            id: applicant.userId,
            firstName: profile.name?.split(" ")[0] || "N/A",
            lastName: profile.name?.split(" ")[1] || "",
            gender: profile.gender || "N/A",
            city: profile.location || "N/A",
            roleInterest: profile.primaryInterest || "N/A",
            jobStatus: jobApplieddoc?.jobStatus || "PENDING",
            profilePic:
              profile.profilePicture ||
              "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png",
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
            resume: latestResume?.documentUrl || "",
            phoneNumber: profile.phoneNumber || "N/A",
            email: profile.email || "N/A",
          };
        });

        setCandidateData(formattedData);
      } catch (error) {
        console.error("Error fetching applicants", error);
      }
    };

    if (applicantIds.length > 0) {
      fetchApplicants();
    }
  }, [applicantIds]);

  return (
    <div className="w-full flex flex-col gap-y-6">
      {/* ----- all filters ----- */}

      {/* ----- all data of candidates ----- */}
      <CandidateData
        data={candidateData}
        jobId={location.state?.applicantIds}
      />
    </div>
  );
};

export default JobApplicantsRecruiter;
