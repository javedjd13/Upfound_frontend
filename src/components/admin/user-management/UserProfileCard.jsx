import React, { useState } from "react";
import { TbShieldCheckFilled } from "react-icons/tb";
import userData from "../../../data/admin-data/user-profile.json";
import profileImage from "../../../assets/user.jpg";

const UserProfileCard = () => {
  const [selected, setSelected] = useState("anonymous");
  // console.log(userData)
  const {
    name,
    role,
    about,
    experience,
    isVerified,
    joinedCommunities,
    avatar,
  } = userData;

  return (
    <div className="flex flex-col sm:flex-row gap-6  ">
      {/* Left: Profile Card */}
      <div className="bg-white border border-[#DCDCDC] rounded-[12px] p-6 shadow-sm w-full sm:w-[737px]">
        {/* Top Section */}
        <div className="flex justify-between gap-4 flex-col sm:flex-row">
          {/* Avatar & Info */}
          <div className="flex items-center  gap-4">
            <img
              src={profileImage}
              alt={name}
              className="rounded-full border-[2.09px] border-white object-cover"
              style={{ width: "113px", height: "113px" }}
            />
            <div className="pt-2 ">
              <h2 className="font-urbanist font-extrabold text-[32px] text-[#111115] leading-[100%] flex items-center gap-1 mb-2">
                {name}
                {isVerified && (
                  <TbShieldCheckFilled className="text-blue-500 text-[20px]" />
                )}
              </h2>
              <p className="font-urbanist text-[16px] font-medium text-[#949494] leading-[100%]">
                {role}
              </p>
            </div>
          </div>

          {/* Buttons + Toggle */}
          <div className="flex flex-col items-end gap-2 mt-4 sm:mt-0">
            {/* Action Buttons */}
            <div className="flex gap-2">
              <button className="flex items-center justify-center text-[14px] text-white bg-[#F25A29] rounded-[8px] w-[69px] h-[29px] font-urbanist font-medium">
                Delete
              </button>
              <button className="flex items-center justify-center w-[53px] h-[31px] bg-[#F25A29] border border-[#F25A29] text-white text-xs rounded-[16px] font-urbanist">
                Block
              </button>
              <button className="flex items-center justify-center text-[16px] text-[#F25A29] font-urbanist font-medium leading-[100%]">
                Unblock
              </button>
            </div>

            {/* Toggle Button Group */}
            <div className="bg-[#F3F3F3] rounded-full px-1 py-1 inline-flex gap-2 mt-2">
              <button
                onClick={() => setSelected("anonymous")}
                className={`text-xs px-3 py-1 rounded-full font-urbanist transition-all duration-200 ${
                  selected === "anonymous"
                    ? "bg-[#F25A29] text-white"
                    : "text-[#F25A29] bg-transparent"
                }`}
              >
                Anonymous
              </button>
              <button
                onClick={() => setSelected("non-anonymous")}
                className={`text-xs px-3 py-1 rounded-full font-urbanist transition-all duration-200 ${
                  selected === "non-anonymous"
                    ? "bg-[#F25A29] text-white"
                    : "text-[#F25A29] bg-transparent"
                }`}
              >
                Non-Anonymous
              </button>
            </div>
          </div>
        </div>

        {/* About Section */}
        <div className="mt-6">
          <h3 className="font-urbanist font-semibold text-[16px] text-[#111115] mb-1">
            About
          </h3>
          <p className="text-[16px] font-semibold font-urbanist text-[#949494] leading-[100%]">
            {about}
          </p>
        </div>

        {/* Experience Section */}
        <div className="mt-5">
          <h3 className="font-urbanist font-semibold text-[16px] text-[#111115] mb-1">
            Work Experience
          </h3>
          <ul className="list-disc ml-6 text-[16px] font-semibold font-urbanist text-[#949494] leading-[100%]">
            {experience.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Right: Communities Sidebar */}
      <div
  className="shadow-md px-6 py-5 rounded-[20px]"
  style={{
    width: "302px",
    height: "184px",
    background: "linear-gradient(115.49deg, #F25A29 39.99%, rgba(242, 90, 41, 0.64) 97.71%)",
    opacity: 1,
  }}
>
  {/* Header */}
  <h3
    style={{
      fontFamily: "Urbanist",
      fontWeight: 600,
      fontSize: "28px",
      lineHeight: "56px",
      color: "#FFFFFF",
      marginBottom: "12px",
    }}
  >
    Joined Communities
  </h3>

  {/* Community List */}
  <ul style={{ fontFamily: "Urbanist" }} className="space-y-1">
    {joinedCommunities.map((community, idx) => (
      <li
        key={idx}
        style={{
          fontWeight: 600,
          fontSize: "18px",
          lineHeight: "100%",
          color: "#FFFFFF",
        }}
      >
        • {community}
      </li>
    ))}
  </ul>
</div>

    </div>
  );
};

export default UserProfileCard;
