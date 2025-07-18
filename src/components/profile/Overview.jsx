// // import React, { useState } from "react";

// import { useGetJobseekerProfileQuery } from "../../redux/apis/profileApi";

// const Overview = ({ setActiveTab }) => {
//   const { data: apiData, isLoading, isError } = useGetJobseekerProfileQuery();
//   if (isLoading) return <div>Loading profile...</div>;
//   if (isError) return <div>Failed to load profile.</div>;

//   const data = apiData?.data;

//   // const [openToWorkRemote, setOpenToWorkRemote] = useState(data.openToWork);
//   console.log("This is Overview Page Data Before call", data);
//   const {
//     _id,
//     name,
//     bio,
//     email,
//     phoneNumber,
//     location,
//     education,
//     institute,
//     desiredRole,
//     skills,
//     preferences,
//     cultures,
//     age,
//     gender,
//     primaryInterest,
//     yearOfPassing,
//     status,
//     certification,
//     yearOfCertification,
//     resume,
//   } = data || {};
//   console.log("This is Overview Page Data after", data);

//   return (
//     <div>
//       {data.name ? (
//         <div className="flex flex-col gap-y-4">
//           {/* ----- name part ---- */}

//           <div className="flex gap-x-8 items-center">
//             <div className="flex flex-col ">
//               <span className="text-base font-semibold"> Name</span>
//               <span className="text-justify font-semibold text-sm text-lightgray-text-2">
//                 {name}
//               </span>
//             </div>

//             <div className="flex flex-col ">
//               <span className="text-base font-semibold"> Age</span>
//               <span className="text-justify font-semibold text-sm text-lightgray-text-2">
//                 {age ? age : "N/A"}
//               </span>
//             </div>

//             <div className="flex flex-col ">
//               <span className="text-base font-semibold"> Location</span>
//               <span className="text-justify font-semibold text-sm text-lightgray-text-2">
//                 {location}
//               </span>
//             </div>
//           </div>

//           {/* ---- about me part ---- */}

//           <div className="flex flex-col gap-y-1">
//             <span className="text-base font-semibold"> About Me</span>
//             <span className="text-justify font-semibold text-sm text-lightgray-text-2">
//               {bio ? bio : "N/A"}
//             </span>
//           </div>

//           {/* ----- email part --- */}

//           <div className="flex gap-x-8 items-center">
//             <div className="flex flex-col ">
//               <span className="text-base font-semibold"> E-mail</span>
//               <span className="text-justify font-semibold text-sm text-lightgray-text-2">
//                 {email}
//               </span>
//             </div>

//             <div className="flex flex-col ">
//               <span className="text-base font-semibold"> Phone</span>
//               <span className="text-justify font-semibold text-sm text-lightgray-text-2">
//                 {`+91 ${phoneNumber}`}
//               </span>
//             </div>

//             <div className="flex flex-col ">
//               <span className="text-base font-semibold">Gender</span>
//               <span className="text-justify font-semibold text-sm text-lightgray-text-2">
//                 {gender || "N/A"}
//               </span>
//             </div>

//             <div className="flex flex-col ">
//               <span className="text-base font-semibold">Status</span>
//               <span className="text-justify font-semibold text-sm text-lightgray-text-2">
//                 {status || "N/A"}
//               </span>
//             </div>
//           </div>

//           {/* ----- primary interest part ---- */}
//           <div className="flex flex-col ">
//             <span className="text-base font-semibold"> Primary Interests</span>
//             <p className=" font-semibold text-sm text-lightgray-text-2 flex flex-col">
//               {primaryInterest || "N/A"}
//             </p>
//           </div>

//           {/* ----- education part ---- */}
//           <div className="flex flex-col ">
//             <span className="text-base font-semibold"> Education</span>
//             <p className=" font-semibold text-sm text-lightgray-text-2 flex flex-col">
//               {education || "N/A"} | {institute || "N/A"} |{" "}
//               {yearOfPassing || "N/A"}
//             </p>
//           </div>

//           {/* ----- desired role ---- */}
//           <div className="flex flex-col gap-y-1">
//             <span className="text-base font-semibold">Desired Role</span>
//             <p className="font-semibold text-sm text-lightgray-text-2 flex gap-x-1">
//               {Array.isArray(data?.workExperience) &&
//               data.workExperience.length > 0
//                 ? data.workExperience.map((item, idx) => (
//                     <span key={idx}>
//                       {item?.title || "N/A"}
//                       {idx === data.workExperience.length - 1 ? "" : ", "}
//                     </span>
//                   ))
//                 : "N/A"}
//             </p>
//           </div>

//           {/* ----- skills part ---- */}

//           <div className="flex flex-col ">
//             <span className="text-base font-semibold"> Skills</span>
//             <span className=" font-semibold text-sm text-lightgray-text-2">
//               {/* {skills.map((skill, idx) => ( */}
//               {skills && skills.length > 0
//                 ? skills.map((skill, idx) => (
//                     <span key={idx}>
//                       {skill || "N/A"}
//                       {idx === skills.length - 1 ? "" : ", "}
//                     </span>
//                   ))
//                 : "N/A"}
//             </span>
//           </div>

//           {/* ----- certification part ---- */}
//           <div className="flex flex-col ">
//             <span className="text-base font-semibold">
//               Certifications & Licenses
//             </span>
//             <p className=" font-semibold text-sm text-lightgray-text-2 flex flex-col">
//               {certification || "N/A"} | {institute || "N/A"} |{" "}
//               {yearOfCertification || "N/A"}
//             </p>
//           </div>

//           {/* ----- Resume ---- */}
//           <div className="flex flex-col gap-y-1">
//             <span className="text-base font-semibold">Resume</span>

//             {/* //Here we add resume link  */}
//             <a
//               href="/"
//               className="font-semibold text-sm text-lightgray-text-2 flex gap-x-1 underline"
//             >
//               {resume ? "Download Resume" : "No Resume Uploaded"}
//             </a>
//           </div>

//           {/* ----- prefernces part ---- */}

//           <div className="flex flex-col ">
//             <span className="text-base font-semibold">Preferences</span>
//             <span className=" font-semibold text-sm text-lightgray-text-2">
//               {Array.isArray(preferences) && preferences.length > 0
//   ? preferences.map((item, idx) => (
//       <span key={idx}>
//         {item}
//         {idx === preferences.length - 1 ? "" : " | "}
//       </span>
//     ))
//   : "N/A"}

//             </span>
//           </div>

//           {/* -----cultures part ---- */}

//           <div className="flex flex-col ">
//             <span className="text-base font-semibold">Cultures</span>
//             <span className=" font-semibold text-sm text-lightgray-text-2">
//               {Array.isArray(cultures) && cultures.length > 0
//                 ? cultures.map((item, idx) => (
//                     <span key={idx}>
//                       {item}
//                       {idx === cultures.length - 1 ? "" : " | "}
//                     </span>
//                   ))
//                 : "N/A"}
//             </span>
//           </div>
//         </div>
//       ) : (
//         <div className="flex flex-col justify-center items-center   h-[240px]">
//           <span
//             onClick={() => setActiveTab("Profile")}
//             className="text-xl  cursor-pointer py-3 px-6 bg-orange-200 text-white-100 rounded-[15px]"
//           >
//             Complete your profile to check overview
//           </span>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Overview;
// import React, { useState } from "react";
import { useGetJobseekerProfileQuery } from "../../redux/apis/profileApi";

const Overview = ({ setActiveTab }) => {
  const { data: apiData, isLoading, isError } = useGetJobseekerProfileQuery();
  if (isLoading) return <div>Loading profile...</div>;
  if (isError) return <div>Failed to load profile.</div>;

  const data = apiData?.data;

  // Nested destructuring
  const {
    _id,
    name,
    bio,
    email,
    phoneNumber,
    location,
    age,
    gender,
    primaryInterest,
    status,
    resume,
    desiredRole = [],
    skills = [],
    preferences = [],
    cultures = [],
    education = {},
    certification = {},
    workExperience = [],
  } = data || {};

  const {
    education: eduDegree,
    institute: eduInstitute,
    yearOfPassing,
  } = education || {};

  const {
    certification: certName,
    institute: certInstitute,
    yearOfCertification,
  } = certification || {};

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
              {desiredRole.length > 0 ? desiredRole.join(", ") : "N/A"}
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
              href={resume || "/"}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-sm text-lightgray-text-2 flex gap-x-1 underline"
            >
              {resume ? "Download Resume" : "No Resume Uploaded"}
            </a>
          </div>

          {/* ----- preferences ---- */}
          <div className="flex flex-col">
            <span className="text-base font-semibold">Preferences</span>
            <span className="font-semibold text-sm text-lightgray-text-2">
              {preferences.length > 0 ? preferences.join(" | ") : "N/A"}
            </span>
          </div>

          {/* ----- cultures ---- */}
          <div className="flex flex-col">
            <span className="text-base font-semibold">Cultures</span>
            <span className="font-semibold text-sm text-lightgray-text-2">
              {cultures.length > 0 ? cultures.join(" | ") : "N/A"}
            </span>
          </div>
        </div>
      ) : (
        <div className="flex flex-col justify-center items-center h-[240px]">
          <span
            onClick={() => setActiveTab("Profile")}
            className="text-xl cursor-pointer py-3 px-6 bg-orange-200 text-white-100 rounded-[15px]"
          >
            Complete your profile to check overview
          </span>
        </div>
      )}
    </div>
  );
};

export default Overview;
