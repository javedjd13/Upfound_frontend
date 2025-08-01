import React, { useState } from "react";
import { TbShieldCheckFilled } from "react-icons/tb";
import userData from "../../../data/admin-data/user-profile.json";
import profileImage from "../../../assets/user.jpg";

const UserProfileCard = () => {
  const [selected, setSelected] = useState("anonymous");

  const { name, role, about, experience, isVerified, joinedCommunities } =
    userData;

  return (
    <div className="flex  lg:flex-row gap-4 sm:gap-6 w-full">
      {/* Left: Profile Card */}
      <div className="bg-white border border-[#DCDCDC] rounded-[12px] p-4 sm:p-6 shadow-sm w-full lg:w-[737px]">
        {/* Top Section */}
        <div className="flex  sm:flex-row justify-between gap-4 sm:gap-6">
          {/* Avatar & Info */}
          <div className="flex items-center gap-3 sm:gap-4 overflow-hidden">
            <img
              src={profileImage}
              alt={name}
              className="rounded-full border-2 border-white object-cover w-[52px] h-[52px] sm:w-[80px] sm:h-[80px] md:w-[100px] md:h-[100px] lg:w-[113px] lg:h-[113px] flex-shrink-0"
            />

            <div className="min-w-0 overflow-hidden">
              <h2 className="font-urbanist font-extrabold text-[15px] sm:text-[24px] lg:text-[32px] text-[#111115] flex items-center gap-1 mb-1 sm:mb-2 whitespace-nowrap overflow-hidden text-ellipsis leading-none">
                {name}
                {isVerified && (
                  <TbShieldCheckFilled className="text-blue-500 text-base sm:text-lg" />
                )}
              </h2>
              <p className="font-urbanist text-[7.5px] sm:text-base lg:text-[16px] font-medium text-[#949494] whitespace-nowrap overflow-hidden text-ellipsis">
                {role}
              </p>
            </div>
          </div>

          {/* Buttons + Toggle */}
          <div className="flex flex-col items-end gap-2 mt-2 sm:mt-0">
            {/* Action Buttons */}
            <div className="flex flex-wrap justify-end gap-2">
              <button className=" sm:inline-flex text-[10px] sm:text-[12px] bg-[#F25A29] text-white rounded-[6px] sm:rounded-[8px] w-[56px] sm:w-[69px] h-[24px] sm:h-[29px] font-urbanist font-medium items-center justify-center">
                Delete
              </button>

              <button className="text-[6px] sm:text-xs bg-[#F25A29] text-white border border-[#F25A29] rounded-[12px] sm:rounded-[16px] w-[26px] sm:w-[53px] h-[15px] sm:h-[28px] font-urbanist flex items-center justify-center">
                Block
              </button>
              <button className="text-[6px] sm:text-xs text-[#F25A29] font-urbanist font-medium">
                Unblock
              </button>
            </div>

            {/* Toggle Button Group */}
            <div className="bg-[#F3F3F3] rounded-full w-[94] h-[24px] sm:h-[30px] inline-flex items-center justify-center gap-1 sm:gap-2 mt-1 sm:mt-2  sm:px-2">
              <button
                onClick={() => setSelected("anonymous")}
                className={`text-[7px] sm:text-xs h-[20px] sm:h-[26px] min-w-[70px] sm:min-w-[90px] px-2 sm:px-3 rounded-full font-urbanist transition-all duration-200 flex items-center justify-center ${
                  selected === "anonymous"
                    ? "bg-[#F25A29] text-white"
                    : "text-[#F25A29]"
                }`}
              >
                Anonymous
              </button>
              <button
                onClick={() => setSelected("non-anonymous")}
                className={`text-[7px] sm:text-xs h-[20px] sm:h-[26px] min-w-[90px] sm:min-w-[110px] px-2 sm:px-3 rounded-full font-urbanist transition-all duration-200 flex items-center justify-center ${
                  selected === "non-anonymous"
                    ? "bg-[#F25A29] text-white"
                    : "text-[#F25A29]"
                }`}
              >
                Non-Anonymous
              </button>
            </div>
          </div>
        </div>

        {/* About Section */}
        <div className="mt-4 sm:mt-6">
          <h3 className="font-urbanist font-semibold text-[9px] sm:text-[16px] text-[#111115] mb-1">
            About
          </h3>
          <p className="text-[7px] sm:text-[14px] font-medium font-urbanist text-[#949494]">
            {about}
          </p>
        </div>

        {/* Experience Section */}
        <div className="mt-4">
          <h3 className="font-urbanist font-semibold text-[9px] sm:text-[16px] text-[#111115] mb-1">
            Work Experience
          </h3>
          <ul className="list-disc ml-4 text-[7px] sm:text-[14px] font-medium font-urbanist text-[#949494]">
            {experience.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Right: Communities Sidebar */}
      {/** Joined Communities - visible only on sm+ screens */}
      <div
        className="hidden sm:block rounded-[16px] shadow-md p-4 sm:px-6 sm:py-5 lg:w-[302px] flex-shrink-0"
        style={{
          background:
            "linear-gradient(115.49deg, #F25A29 39.99%, rgba(242, 90, 41, 0.64) 97.71%)",
        }}
      >
        <h3 className="font-urbanist font-semibold text-[20px] sm:text-[24px] lg:text-[28px] text-white mb-2 leading-[1.3]">
          Joined Communities
        </h3>
        <ul className="space-y-1 font-urbanist text-white text-[12px] sm:text-[16px] font-medium">
          {joinedCommunities.map((community, idx) => (
            <li key={idx}>• {community}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default UserProfileCard;
