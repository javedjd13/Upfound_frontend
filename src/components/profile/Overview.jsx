import { useGetJobseekerProfileQuery } from "../../redux/apis/profileApi";
import Loader from "../common/Loader";
const Overview = ({ setActiveTab }) => {
  const { data: apiData, isLoading, isError } = useGetJobseekerProfileQuery();

 
  // 🟡 Show loader if loading
  if (isLoading) return <Loader />;
  // 🔴 If error, show error message
  if (isError)
    return <div>Failed to load profile. Please try again later.</div>;
  const data = apiData?.data;
  // console.log("Profile Overview Data 1st: ", data)
  // 🔵 If data is not available yet or is completely empty, don't render anything
  if (!data || Object.keys(data).length === 0) return null;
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
  const joinValues = (values = []) =>
    values.filter((val) => val && val.trim() !== "").join(" | ");


  // console.log("Resume url: ", documentUrl); 
  return (
    <div>
      {bio && documentUrl && activelyLooking && nextJobGoals ? (
        <div className="flex flex-col gap-y-4">
          {/* ----- name part ---- */}
          <div className="flex gap-x-8 items-center">
            {/* name */}
            {name && (
              <div className="flex flex-col">
                <span className="text-base font-semibold">Name</span>
                <span className="text-justify font-semibold text-sm text-lightgray-text-2">
                  {name}
                </span>
              </div>
            )}
            {/* age */}
            {age && (
              <div className="flex flex-col">
                <span className="text-base font-semibold">Age</span>
                <span className="text-justify font-semibold text-sm text-lightgray-text-2">
                  {age}
                </span>
              </div>
            )}
            {/* location */}
            {location && (
              <div className="flex flex-col">
                <span className="text-base font-semibold">Location</span>
                <span className="text-justify font-semibold text-sm text-lightgray-text-2">
                  {location}
                </span>
              </div>
            )}
          </div>
          {/* ---- about me part ---- */}
          {bio && (
            <div className="flex flex-col gap-y-1">
              <span className="text-base font-semibold">About Me</span>
              <span className="text-justify font-semibold text-sm text-lightgray-text-2">
                {bio}
              </span>
            </div>
          )}
          {/* ----- email & contact ---- */}
          <div className="flex gap-x-8 items-center">
            {/* email */}
            {email && (
              <div className="flex flex-col">
                <span className="text-base font-semibold">E-mail</span>
                <span className="text-justify font-semibold text-sm text-lightgray-text-2">
                  {email}
                </span>
              </div>
            )}

            {/* phoneNumber */}
            {phoneNumber && (
              <div className="flex flex-col">
                <span className="text-base font-semibold">Phone</span>
                <span className="text-justify font-semibold text-sm text-lightgray-text-2">
                  {`+91 ${phoneNumber}`}
                </span>
              </div>
            )}
            {/* gender */}
            {gender && (
              <div className="flex flex-col">
                <span className="text-base font-semibold">Gender</span>
                <span className="text-justify font-semibold text-sm text-lightgray-text-2">
                  {gender}
                </span>
              </div>
            )}
            <div className="flex flex-col">
              <span className="text-base font-semibold">Status</span>
              <span className="text-justify font-semibold text-sm text-lightgray-text-2">
                {status}
              </span>
            </div>
          </div>
          {/* ----- primary interest ---- */}
          {primaryInterest && (
            <div className="flex flex-col">
              <span className="text-base font-semibold">Primary Interest</span>
              <span className="text-justify font-semibold text-sm text-lightgray-text-2">
                {primaryInterest}
              </span>
            </div>
          )}
          {/* ----- education ---- */}
          {(eduDegree || eduInstitute || yearOfPassing) && (
            <div className="flex flex-col">
              <span className="text-base font-semibold">Education</span>
              <p className="font-semibold text-sm text-lightgray-text-2">
                {`${eduDegree} | ${eduInstitute} | ${yearOfPassing}`}
              </p>
            </div>
          )}
          {/* ----- desired role ---- */}
          {desiredRoles.length > 0 && (
            <div className="flex flex-col gap-y-1">
              <span className="text-base font-semibold">Desired Role</span>
              <p className="font-semibold text-sm text-lightgray-text-2">
                {joinValues(desiredRoles)}
              </p>
            </div>
          )}
          {/* ----- skills ---- */}
          {skills && skills.length > 0 && (
            <div className="flex flex-col gap-y-1">
              <span className="text-base font-semibold">Skills</span>
              <p className="font-semibold text-sm text-lightgray-text-2">
                {joinValues(skills)}
              </p>
            </div>
          )}
          {/* ----- certification ---- */}
          {(certName || certInstitute || yearOfCertification) && (
            <div className="flex flex-col">
              <span className="text-base font-semibold">Certifications</span>
              <span className="font-semibold text-sm text-lightgray-text-2">
                {`${certName} | ${certInstitute} | ${yearOfCertification}`}
              </span>
            </div>
          )}
          {/* ----- resume ---- */}
          {documentUrl && (
            <div className="flex flex-col gap-y-1">
              <span className="text-base font-semibold">Resume</span>
              <a
                href={documentUrl || "/"}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-sm text-lightgray-text-2 flex gap-x-1 underline"
              >
                {documentUrl ? "Download Resume" : "No Resume Uploaded"}
              </a>
            </div>
          )}
          {/* ----- preferences ---- */}
          {(activelyLooking ||
            workArrangement ||
            startupStagePreference ||
            jobType) && (
            <div className="flex flex-col">
              <span className="text-base font-semibold">Preferences</span>
              <span className="font-semibold text-sm text-lightgray-text-2">
                {[
                  `
                  ${activelyLooking} |
                  ${workArrangement} |
                  ${startupStagePreference} |
                  ${jobType}
                `,
                ]}
              </span>
            </div>
          )}
          {/* ----- cultures ---- */}
          {(nextJobGoals ||
            workMotivation ||
            workStylePreference ||
            preferredWorkEnvironment) && (
            <div className="flex flex-col">
              <span className="text-base font-semibold">Cultures</span>
              <span className="font-semibold text-sm text-lightgray-text-2 linespace-4">
                {[
                  `
                  ${nextJobGoals} |
                  ${workMotivation} |
                  ${workStylePreference} |
                  ${preferredWorkEnvironment}
                `,
                ]}
              </span>
            </div>
          )}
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
