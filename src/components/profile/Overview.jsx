import React, { useState } from "react";

const Overview = ({ data, setActiveTab }) => {
  const [openToWorkRemote, setOpenToWorkRemote] = useState(data.openToWork);
  

  return (
    <div>
      {data.bio ? (
        <div className="flex flex-col gap-y-4">
          {/* ----- name part ---- */}

          <div className="flex gap-x-8 items-center">
            <div className="flex flex-col ">
              <span className="text-base font-semibold"> Name</span>
              <span className="text-justify font-semibold text-sm text-lightgray-text-2">
                {data.name}
              </span>
            </div>

            <div className="flex flex-col ">
              <span className="text-base font-semibold"> Age</span>
              <span className="text-justify font-semibold text-sm text-lightgray-text-2">
                21
              </span>
            </div>

            <div className="flex flex-col ">
              <span className="text-base font-semibold"> Location</span>
              <span className="text-justify font-semibold text-sm text-lightgray-text-2">
                {data.location}
              </span>
            </div>
          </div>

          {/* ---- about me part ---- */}

          <div className="flex flex-col gap-y-1">
            <span className="text-base font-semibold"> About Me</span>
            <span className="text-justify font-semibold text-sm text-lightgray-text-2">
              {data.bio}
            </span>
          </div>

          {/* ----- email part --- */}

          <div className="flex gap-x-8 items-center">
            <div className="flex flex-col ">
              <span className="text-base font-semibold"> E-mail</span>
              <span className="text-justify font-semibold text-sm text-lightgray-text-2">
                {data.email}
              </span>
            </div>

            <div className="flex flex-col ">
              <span className="text-base font-semibold"> Phone</span>
              <span className="text-justify font-semibold text-sm text-lightgray-text-2">
                {`+91 ${data.phoneNumber}`}
              </span>
            </div>

            <div className="flex flex-col ">
              <span className="text-base font-semibold">Gender</span>
              <span className="text-justify font-semibold text-sm text-lightgray-text-2">
                Male
              </span>
            </div>

            <div className="flex flex-col ">
              <span className="text-base font-semibold">Status</span>
              <span className="text-justify font-semibold text-sm text-lightgray-text-2">
                Fresher
              </span>
            </div>
          </div>

          {/* ----- primary interest part ---- */}
          <div className="flex flex-col ">
            <span className="text-base font-semibold"> Primary Interests</span>
            <p className=" font-semibold text-sm text-lightgray-text-2 flex flex-col">
              Designing
            </p>
          </div>

          {/* ----- education part ---- */}
          <div className="flex flex-col ">
            <span className="text-base font-semibold"> Education</span>
            <p className=" font-semibold text-sm text-lightgray-text-2 flex flex-col">
              {data.education} | {data.institute} | 2025
            </p>
          </div>

          {/* ----- desired role ---- */}
          <div className="flex flex-col gap-y-1">
            <span className="text-base font-semibold">Desired Role</span>
            <p className="font-semibold text-sm text-lightgray-text-2 flex gap-x-1">
              {data.desiredRole.map((role, idx) => (
                <span key={idx}>
                  {role} {idx === data.desiredRole.length - 1 ? "" : ","}
                </span>
              ))}
            </p>
          </div>

          {/* ----- skills part ---- */}

          <div className="flex flex-col ">
            <span className="text-base font-semibold"> Skills</span>
            <span className=" font-semibold text-sm text-lightgray-text-2">
              {data.skills.map((skill, idx) => (
                <span key={idx}>
                  {skill}
                  {idx === data.skills.length - 1 ? "" : ", "}
                </span>
              ))}
            </span>
          </div>

          {/* ----- certification part ---- */}
          <div className="flex flex-col ">
            <span className="text-base font-semibold">
              Certifications & Licenses
            </span>
            <p className=" font-semibold text-sm text-lightgray-text-2 flex flex-col">
              Python programming | Sler | 2025
            </p>
          </div>

          {/* ----- Resume ---- */}
          <div className="flex flex-col gap-y-1">
            <span className="text-base font-semibold">Resume</span>

            {/* //Here we add resume link  */}
            <a
              href="/"
              className="font-semibold text-sm text-lightgray-text-2 flex gap-x-1 underline"
            >
              johndoe_resume.pdf
            </a>
          </div>

          {/* ----- prefernces part ---- */}

          <div className="flex flex-col ">
            <span className="text-base font-semibold">Preferences</span>
            <span className=" font-semibold text-sm text-lightgray-text-2">
              {data.preferences.map((item, idx) => (
                <span key={idx}>
                  {item}
                  {idx === data.preferences.length - 1 ? "" : " | "}
                </span>
              ))}
            </span>
          </div>

          {/* -----cultures part ---- */}

          <div className="flex flex-col ">
            <span className="text-base font-semibold">Cultures</span>
            <span className=" font-semibold text-sm text-lightgray-text-2">
              {data.cultures.map((item, idx) => (
                <span key={idx}>
                  {item}
                  {idx === data.cultures.length - 1 ? "" : " | "}
                </span>
              ))}
            </span>
          </div>
        </div>
      ) : (
        <div className="flex flex-col justify-center items-center   h-[240px]">
          <span
            onClick={() => setActiveTab("Profile")}
            className="text-xl  cursor-pointer py-3 px-6 bg-orange-200 text-white-100 rounded-[15px]"
          >
            Complete your profile to check overview
          </span>
        </div>
      )}
    </div>
  );
};

export default Overview;
