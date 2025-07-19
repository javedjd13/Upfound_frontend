import { useGetJobseekerProfileQuery } from "../../redux/apis/profileApi";
import Loader from "../common/Loader";

const Overview = ({ setActiveTab }) => {
  const { data: apiData, isLoading, isError } = useGetJobseekerProfileQuery();
  if (isLoading) return <Loader />;
  if (isError)
    return <div>Failed to load profile. {"Please try again later."}</div>;

  const data = apiData?.data;
  // console.log("Profile Overview Data 1st: ", data);

  // Nested destructuring
  const {
    name,
    bio,
    email,
    phoneNumber,
    location,
    age,
    documentUrl,
    gender,
    primaryInterest,
    status,
    resume,
    desiredRoles = [],
    skills = [],
    preferences = [],
    cultures = [],
    certifications = [],
    nextJobGoals,
    preferredWorkEnvironment,
    workMotivation,
    workStylePreference,
    activelyLooking,
    workArrangement,
    startupStagePreference,
    jobType,
  } = data || {};

  const education = data?.userEducation?.[0]?.education?.[0] || {};

  const {
    degree: eduDegree,
    institution: eduInstitute,
    graduationYear: yearOfPassing,
  } = education;

  const {
    name: certName,
    institution: certInstitute,
    graduationYear: yearOfCertification,
  } = certifications?.[0] || {};

  return (
    <div>
      {name ? (
        <div className="flex flex-col gap-y-4">
          {/* ----- name part ---- */}
          <div className="flex gap-x-8 items-center">
            <div className="flex flex-col">
              <span className="text-base font-semibold">Name</span>
              <span className="text-justify font-semibold text-sm text-lightgray-text-2">
                {name}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-base font-semibold">Age</span>
              <span className="text-justify font-semibold text-sm text-lightgray-text-2">
                {age || "N/A"}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-base font-semibold">Location</span>
              <span className="text-justify font-semibold text-sm text-lightgray-text-2">
                {location || "N/A"}
              </span>
            </div>
          </div>

          {/* ---- about me part ---- */}
          <div className="flex flex-col gap-y-1">
            <span className="text-base font-semibold">About Me</span>
            <span className="text-justify font-semibold text-sm text-lightgray-text-2">
              {bio || "N/A"}
            </span>
          </div>

          {/* ----- email & contact ---- */}
          <div className="flex gap-x-8 items-center">
            <div className="flex flex-col">
              <span className="text-base font-semibold">E-mail</span>
              <span className="text-justify font-semibold text-sm text-lightgray-text-2">
                {email}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-base font-semibold">Phone</span>
              <span className="text-justify font-semibold text-sm text-lightgray-text-2">{`+91 ${phoneNumber}`}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-base font-semibold">Gender</span>
              <span className="text-justify font-semibold text-sm text-lightgray-text-2">
                {gender || "N/A"}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-base font-semibold">Status</span>
              <span className="text-justify font-semibold text-sm text-lightgray-text-2">
                {status || "N/A"}
              </span>
            </div>
          </div>

          {/* ----- primary interest ---- */}
          <div className="flex flex-col">
            <span className="text-base font-semibold">Primary Interests</span>
            <p className="font-semibold text-sm text-lightgray-text-2">
              {primaryInterest || "N/A"}
            </p>
          </div>

          {/* ----- education ---- */}
          <div className="flex flex-col">
            <span className="text-base font-semibold">Education</span>
            <p className="font-semibold text-sm text-lightgray-text-2">
              {eduDegree || "N/A"} | {eduInstitute || "N/A"} |{" "}
              {yearOfPassing || "N/A"}
            </p>
          </div>

          {/* ----- desired role ---- */}
          <div className="flex flex-col gap-y-1">
            <span className="text-base font-semibold">Desired Role</span>
            <p className="font-semibold text-sm text-lightgray-text-2">
              {desiredRoles.length > 0 ? desiredRoles.join(", ") : "N/A"}
            </p>
          </div>

          {/* ----- skills ---- */}
          <div className="flex flex-col">
            <span className="text-base font-semibold">Skills</span>
            <span className="font-semibold text-sm text-lightgray-text-2">
              {skills.length > 0 ? skills.join(", ") : "N/A"}
            </span>
          </div>

          {/* ----- certification ---- */}
          <div className="flex flex-col">
            <span className="text-base font-semibold">
              Certifications & Licenses
            </span>
            <p className="font-semibold text-sm text-lightgray-text-2">
              {certName || "N/A"} | {certInstitute || "N/A"} |{" "}
              {yearOfCertification || "N/A"}
            </p>
          </div>

          {/* ----- resume ---- */}
          <div className="flex flex-col gap-y-1">
            <span className="text-base font-semibold">Resume</span>
            <a
              href={documentUrl || "/"}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-sm text-lightgray-text-2 flex gap-x-1 underline">
              {resume ? "Download Resume" : "No Resume Uploaded"}
            </a>
          </div>

          {/* ----- preferences ---- */}
          <div className="flex flex-col">
            <span className="text-base font-semibold">Preferences</span>
            <span className="font-semibold text-sm text-lightgray-text-2">
              {` ${activelyLooking} | ${workArrangement} | ${startupStagePreference} | ${jobType} `}
            </span>
          </div>

          {/* ----- cultures ---- */}
          <div className="flex flex-col">
            <span className="text-base font-semibold">Cultures</span>
            <span className="font-semibold text-sm text-lightgray-text-2 linespace-4">
              {`${nextJobGoals || ""} | ${preferredWorkEnvironment || ""} | ${
                workMotivation || ""
              } | ${workStylePreference || ""}`}
            </span>
          </div>
        </div>
      ) : (
        <div className="flex flex-col justify-center items-center h-[240px]">
          <span
            onClick={() => setActiveTab("Profile")}
            className="text-xl cursor-pointer py-3 px-6 bg-orange-200 text-white-100 rounded-[15px]">
            Complete your profile to check overview
          </span>
        </div>
      )}
    </div>
  );
};

export default Overview;
