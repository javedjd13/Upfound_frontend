import React, { useState } from "react";
import { FaSquareFull } from "react-icons/fa6";
import profilePhoto from "../../assets/profile.png";
import Overview from "../../components/profile/Overview";
import Profile from "../../components/profile/profileForm/Profile";
import Resume from "../../components/profile/Resume";
import Preferences from "../../components/profile/Preferences";
import Culture from "../../components/profile/Culture";
import { MdEdit } from "react-icons/md";
import { useGetJobseekerProfileQuery } from "../../redux/apis/profileApi";

const JobseekerProfile = () => {
  // const user = {
  //   profileImage: profilePhoto,
  //   name: "John Doe",
  //   location: "Mumbai , India",
  //   education: "Bachelor of Technology",
  //   experience: "6 months",
  //   phoneNumber: "9867451237",
  //   email: "johndoe123@yahoo.in",
  //   availability: "Immediate",
  //   profileViews: 24,
  //   searchViews: 24,
  //   portfolioLink: "www.behnace.net/johndoe/work",
  //   secondaryLink: "www.behnace.net/johndoe/work",
  //   bio: "I am a B.Tech graduate  eager to contribute technical skills and a passion for innovation to a dynamic startup environment. I am looking for opportunities to apply my knowledge and learn from the ground up. Beyond the tech world, I find inspiration and clarity in trekking adventures, fostering a resilient and problem-solving mindset. I am excited to connect with forward-thinking teams and contribute to impactful projects",
  //   skills: ["HTML", "CSS", "JavaScript", "React", "Node.js"],
  //   institute: "University of Mumbai",
  //   desiredRole: ["Software Designer", "UI Developer"],
  //   desiredSalary: "",
  //   desiredLocation: "Mumbai , India",
  //   preferences: [
  //     "Actively looking for opportunities",
  //     "Remote",
  //     "Growth Stage",
  //     "Contract",
  //   ],
  //   cultures: ["Senior Position", "My Goals", "Team", "In Office"],
  //   openToWork: true,
  // };

  const tabs = ["Overview", "Profile", "Resume", "Preferences", "Culture"];

  const [activeTab, setActiveTab] = useState("Overview");

  // Fetching jobseeker profile data using the custom hook
  const { data: response, isLoading, isError } = useGetJobseekerProfileQuery();

  if (isLoading) return <p className="text-center">Loading...</p>;
  if (isError || !response || !response.data)
    return <p className="text-center text-red-500">Failed to load profile</p>;

  console.log("API Data from JobSeekerProfile Component ===>", response);

  const apiData = response.data;

  const userData = {
    ...apiData,
    name: apiData.name || "John Doe",
    profileImage: apiData.profilePicture || profilePhoto,
    profileViews: apiData.profileView || 0,
    searchViews: apiData.searchView || 0,
    skills: apiData.skills || [],
    desiredRole: apiData.desiredRole || [],
    preferences: apiData.preferences || [],
    cultures: apiData.cultures || [],
    portfolioLink: apiData.portfolioLink || "",
    secondaryLink: apiData.secondaryLink || "",
    bio: apiData.bio || "No bio provided",
    institute: apiData.institute || "Not provided",
    desiredSalary: apiData.desiredSalary || "",
    openToWork: apiData.openToWork || false,
    location: apiData.location || "Not provided",
    education: apiData.education || "Not provided",
    experience: apiData.experience || "N/A",
    phoneNumber: apiData.phoneNumber || "Not provided",
    email: apiData.email || "Not provided",
    availability: apiData.availability || "N/A",
  };

  return (
    <div className=" min-w-[1100px] h-full bg-offwhite-bg  overflow-x-hidden py-8 flex flex-col gap-y-4">
      <div className="w-full   flex flex-col gap-y-8 ">
        {/* ------ top part ----- */}

        <div className=" flex gap-x-6 justify-between">
          {/* ----- left side ------ */}
          <div className=" rounded-[20px] bg-white-100 shadow-lg shadow-lightgray-200 flex gap-x-6 items-center  px-12 py-4 w-[65%]  border border-lightgray-200">
            {/* ---- profile pic ---- */}

            <div className="flex flex-col gap-y-2">
              <div className="w-[175px] h-[175px]  rounded-full ">
                <img
                  src={userData.profileImage}
                  alt={userData.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex justify-center gap-x-4 items-center text-lightgray-text text-base">
                <p className="flex items-center gap-x-1">
                  Edit{" "}
                  <span>
                    <MdEdit />
                  </span>
                </p>
              </div>
            </div>

            {/* ----- basic details ------ */}

            <div className="flex flex-col  w-full ">
              <h1 className="text-4xl font-bold pb-2 ">{userData.name}</h1>

              <div className="flex py-2 border-t border-lightgray-200 ">
                {/* -- left detail -- */}

                <div className="flex flex-col gap-y-3 border-r pr-3 border-lightgray-200">
                  <li className="flex items-center gap-x-2">
                    <span className="text-lightgray-200 text-sm">
                      <FaSquareFull />
                    </span>
                    <span className="text-lightgray-text text-[12px]">
                      {userData.location}
                    </span>
                  </li>

                  <li className="flex items-center gap-x-2">
                    <span className="text-lightgray-200 text-sm">
                      <FaSquareFull />
                    </span>
                    <span className="text-lightgray-text text-[12px]">
                      {userData.education || "Not provided"}
                    </span>
                  </li>

                  <li className="flex items-center gap-x-2">
                    <span className="text-lightgray-200 text-sm">
                      <FaSquareFull />
                    </span>
                    <span className="text-lightgray-text text-[12px]">
                      {userData.experience || "N/A"} experience
                    </span>
                  </li>
                </div>

                {/* ---- right detail ---- */}

                <div className="flex flex-col gap-y-3 pl-3 w-[40%]">
                  <li className="flex items-center gap-x-2">
                    <span className="text-lightgray-200 text-sm">
                      <FaSquareFull />
                    </span>
                    <span className="text-lightgray-text text-[12px]">
                      {userData.phoneNumber}
                    </span>
                  </li>

                  <li className="flex items-center gap-x-2">
                    <span className="text-lightgray-200 text-sm">
                      <FaSquareFull />
                    </span>
                    <span className="text-lightgray-text text-[12px]">
                      {response.data.email || "Not provided"}
                    </span>
                  </li>

                  <li className="flex items-center gap-x-2">
                    <span className="text-lightgray-200 text-sm">
                      <FaSquareFull />
                    </span>
                    <span className="text-lightgray-text text-[12px]">
                      {userData.availability || "N/A"} availability
                    </span>
                  </li>
                </div>
              </div>
            </div>
          </div>

          {/* ---- right side ---- */}
          <div className="w-[340px]  rounded-[20px] bg-white-100 shadow-lg shadow-lightgray-200 flex flex-col px-4 border border-lightgray-200">
            {/* --- views part ---- */}

            <div className="flex  py-2 w-full text-lg border-b border-lightgray-200  ">
              <li className="flex flex-col items-center w-full px-2 border-r border-lightgray-200">
                <span className="font-semibold">{userData.profileViews}</span>
                <span className="font-normal text-lightgray-text">
                  Profile Views
                </span>
              </li>

              <li className="flex flex-col justify-center items-center w-full px-2">
                <button className=" text-[12px] py-2 px-4 w-full bg-orange-100 rounded-[7px] text-white">
                  Community Profile
                </button>
              </li>
            </div>

            {/* ---- link part ---- */}

            <div className="flex flex-col gap-y-2 text-[12px] py-4">
              <li className="flex flex-col gap-y-1  w-full px-2 font-extralight">
                <span className="font-normal text-lightgray-text">
                  Portfolio Link:
                </span>
                {userData.portfolioLink ? (
                  <a
                    href={userData.portfolioLink}
                    className="text-link underline"
                  >
                    {userData.portfolioLink}
                  </a>
                ) : (
                  <span className="py-4 w-full border border-lightgray-200 rounded-md "></span>
                )}
              </li>
              <li className="flex flex-col gap-y-1  w-full px-2 font-extralight">
                {userData.portfolioLink ? (
                  <a
                    href={userData.portfolioLink}
                    className="text-link underline"
                  >
                    {userData.portfolioLink}
                  </a>
                ) : (
                  <span className="py-4 w-full border border-lightgray-200 rounded-md "></span>
                )}
              </li>
              <li className="flex flex-col gap-y-1  w-full px-2 font-extralight">
                {userData.portfolioLink ? (
                  <a
                    href={userData.portfolioLink}
                    className="text-link underline"
                  >
                    {userData.portfolioLink}
                  </a>
                ) : (
                  <span className="py-4 w-full border border-lightgray-200 rounded-md "></span>
                )}
              </li>

              {/* ----- post ---- */}

              {/* <div className="flex mt-2 gap-x-3 justify-between ">
                <input
                  type="text"
                  placeholder="Got something to say?"
                  className="py-3 px-3 rounded-[20px] border-[0.5px] border-lightgray-200 text-lightgray-100"
                />

                <button className="cta-btn py-1 px-2 text-sm w-max">
                  Start a Post
                </button>
              </div> */}
            </div>
          </div>
        </div>

        {/* ----- bottom part ----- */}

        <div
          className="w-full rounded-[20px] bg-white-100 shadow-lg shadow-lightgray-200 py-4 px-6 flex flex-col gap-y-4 border border-lightgray-200
        "
        >
          {/* ------ tab ------ */}
          <div className="flex gap-x-10  border-b border-lightgray-200 ">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`border-b-2  pb-1 text-[15px] font-semibold
                    ${
                      activeTab === tab
                        ? "border-orange-100"
                        : "border-white-100"
                    }
                    `}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* ----- tab based component ---- */}

          <div className="rounded-[20px] pt-6 pb-10 px-6">
            {activeTab === "Overview" && (
              <Overview data={userData} setActiveTab={setActiveTab} />
            )}
            {activeTab === "Profile" && <Profile />}
            {activeTab === "Resume" && <Resume />}
            {activeTab === "Preferences" && <Preferences />}
            {activeTab === "Culture" && <Culture />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobseekerProfile;
