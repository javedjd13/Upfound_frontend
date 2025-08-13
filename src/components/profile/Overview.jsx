import { useGetJobseekerProfileQuery } from "../../redux/apis/profileApi";
import Loader from "../common/Loader";

const Overview = ({ setActiveTab }) => {
  const { data: apiData, isLoading, isError } = useGetJobseekerProfileQuery();

  if (isLoading) return <Loader />;
  if (isError)
    return <div>Failed to load profile. Please try again later.</div>;

  const data = apiData?.data;
  if (!data || Object.keys(data).length === 0) return null;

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
    userEducation,
  } = data || {};
  console.log("status :", status);

  const education = userEducation?.[0]?.education?.[0] || {};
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
    values.filter((val) => val?.trim() !== "").join(" | ");

  const InfoBlock = ({ label, value }) =>
    value ? (
      <div className="flex flex-col gap-[4px]">
        <span className="text-[16px] font-semibold leading-[100%] font-urbanist">
          {label}
        </span>
        <span className="text-[14px] font-semibold text-[#6C6C6C] leading-[100%] tracking-[0.02em] font-urbanist">
          {value}
        </span>
      </div>
    ) : null;

  return (
    <div className="w-auto h-full bg-white border border-[#E7E7F1] rounded-[10px] p-6 overflow-y-auto">
      {bio && documentUrl && activelyLooking && nextJobGoals ? (
        <div className="flex flex-col gap-y-6">
          {/* Basic Info */}
          <div className="flex flex-wrap gap-x-10 gap-y-20">
            <InfoBlock label="Name" value={name} />
            <InfoBlock label="Age" value={age} />
            <InfoBlock label="Location" value={location} />
          </div>

          {/* About */}
          <div className="flex flex-col gap-[16px]">
            <span className="text-[16px] font-semibold leading-[100%] font-urbanist">
              About Me
            </span>
            <span className="text-[14px] font-semibold text-[#6C6C6C] leading-[100%] tracking-[0.02em] font-urbanist">
              {bio}
            </span>
          </div>

          {/* Contact Info */}
          <div className="flex flex-wrap gap-x-10 gap-y-4">
            <InfoBlock label="E-mail" value={email} />
            <InfoBlock label="Phone" value={`+91 ${phoneNumber}`} />
            <InfoBlock label="Gender" value={gender} />
            <InfoBlock label="Status" value={status} />
          </div>

          {/* Primary Interest */}
          <InfoBlock label="Primary Interest" value={primaryInterest} />

          {/* Education */}
          {(eduDegree || eduInstitute || yearOfPassing) && (
            <InfoBlock
              label="Education"
              value={`${eduDegree} | ${eduInstitute} | ${yearOfPassing}`}
            />
          )}

          {/* Desired Role */}
          {desiredRoles.length > 0 && (
            <InfoBlock label="Desired Role" value={joinValues(desiredRoles)} />
          )}

          {/* Skills */}
          {skills.length > 0 && (
            <InfoBlock label="Skills" value={joinValues(skills)} />
          )}

          {/* Certification */}
          {(certName || certInstitute || yearOfCertification) && (
            <InfoBlock
              label="Certifications"
              value={`${certName} | ${certInstitute} | ${yearOfCertification}`}
            />
          )}

          {/* Resume */}
          {documentUrl && (
            <div className="flex flex-col gap-[16px]">
              <span className="text-[16px] font-semibold leading-[100%] font-urbanist">
                Resume
              </span>
              <a
                href={documentUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[14px] font-semibold text-[#6C6C6C] leading-[100%] tracking-[0.02em] font-urbanist"
              >
                Download Resume
              </a>
            </div>
          )}

          {/* Preferences */}
          {(activelyLooking ||
            workArrangement ||
            startupStagePreference ||
            jobType) && (
            <InfoBlock
              label="Preferences"
              value={joinValues([
                activelyLooking,
                workArrangement,
                startupStagePreference,
                jobType,
              ])}
            />
          )}

          {/* Culture Fit */}
          {(nextJobGoals ||
            workMotivation ||
            workStylePreference ||
            preferredWorkEnvironment) && (
            <InfoBlock
              label="Cultures"
              value={joinValues([
                nextJobGoals,
                workMotivation,
                workStylePreference,
                preferredWorkEnvironment,
              ])}
            />
          )}
        </div>
      ) : (
        <div className="flex flex-col justify-center items-center h-full">
          <span
            onClick={() => setActiveTab("Profile")}
            className="text-xl cursor-pointer py-3 px-6 bg-orange-200 text-white rounded-[15px]"
          >
            Complete your profile to check overview
          </span>
        </div>
      )}
    </div>
  );
};

export default Overview;
