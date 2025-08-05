import React, { useState } from "react";
import data from "../../../../data/admin-data/communityFeed.json";
import { FaUsers } from "react-icons/fa";
import { IoIosAddCircleOutline } from "react-icons/io";
import companyLogo from "../../../../assets/company-logo.jpg";
import CommunityPostCard from "./CommunityPostCard";
import WeeklyUpdates from "../WeeklyUpdates";

const CommunityFeed = () => {
  const { company, posts } = data;
  const [tab, setTab] = useState("popular");

  return (
    <div className="max-w-[1280px] mx-auto px-4 py-6 flex flex-col lg:flex-row gap-6 lg:gap-8">
      {/* Left Column */}
      <div className="w-full flex justify-center">
        <div className="flex flex-col items-center space-y-6 w-full max-w-[737px]">
          {/* Company Header Card */}
          <div className="w-full bg-white rounded-xl border border-[#e0e0e0] shadow-sm px-4 sm:px-6 pt-6 pb-4 relative">
            {/* Company Logo */}
            <img
              src={companyLogo}
              alt="Company Logo"
              className="w-[30px] h-[30px] rounded-full border border-[#4F4F50] absolute top-[17.5px] left-[23.5px] object-cover"
            />

            {/* Company Name */}
            <div className="flex justify-center mt-[4px]">
              <h2 className="font-urbanist font-semibold text-[14px] sm:text-[28px] leading-[100%] text-[#202022]">
                {company.name}
              </h2>
            </div>

            {/* Divider */}
            <hr className="mt-4 border border-t-[0.5px] sm:border-t-[1px] border-[#787878] border-opacity-50" />

            {/* Company Stats */}
            <div className="flex  sm:flex-row justify-center gap-2 sm:gap-8 mt-6 text-[12px] sm:text-[16px] text-[#949392] font-urbanist font-semibold text-center">
              <span className="flex items-center gap-1 justify-center">
                <FaUsers className="text-[#949494]" />
                Members - {company.members}
              </span>{" "}
              |
              <span className="flex items-center gap-1 justify-center">
                <span className="text-[#2FCB00]">●</span> Active -{" "}
                {company.active}
              </span>{" "}
              |
              <span className="flex items-center gap-1 justify-center">
                <IoIosAddCircleOutline className="text-[#949494]" />
                Posts - {company.posts}
              </span>
            </div>
          </div>

          {/* Thought Input */}
          <input
            type="text"
            placeholder="Share your thoughts"
            className="w-full max-w-[612px] h-[48px] sm:h-[62px] bg-white border border-[#d0d0d0] rounded-full px-4 sm:px-6 py-2 sm:py-4 text-[14px] sm:text-[16px] placeholder:text-[#949494] font-urbanist focus:outline-none"
          />

          {/* Tab Selector */}
          <div className="w-full max-w-[612px] border-b flex gap-6 font-urbanist font-semibold text-sm mt-1 mb-1">
            <button
              onClick={() => setTab("popular")}
              className={`pb-2 transition-all ${
                tab === "popular"
                  ? "text-[#F25A29] border-b-2 border-[#F25A29]"
                  : "text-[#949494]"
              }`}
            >
              Popular
            </button>
            <button
              onClick={() => setTab("new")}
              className={`pb-2 transition-all ${
                tab === "new"
                  ? "text-[#F25A29] border-b-2 border-[#F25A29]"
                  : "text-[#949494]"
              }`}
            >
              New
            </button>
          </div>

          {/* Posts Feed */}
          <div className="w-full space-y-4">
            {posts.map((post) => (
              <CommunityPostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="hidden lg:block w-full lg:w-[300px] pt-4 lg:pt-[10px]">
        <WeeklyUpdates />
      </div>
    </div>
  );
};

export default CommunityFeed;
