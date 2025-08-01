import React, { useState } from "react";
import data from "../../data/admin-data/communityFeed.json";
import { FaUsers } from "react-icons/fa";
import { IoIosAddCircleOutline } from "react-icons/io";
import companyLogo from "../../assets/company-logo.jpg";
import CommunityPostCard from "./CommunityPostCard";
import WeeklyUpdates from "./WeeklyUpdates";

const CommunityFeed = () => {
  const { company, posts } = data;
  const [tab, setTab] = useState("popular");

  return (
    <div className="max-w-[1280px] mx-auto px-4 py-6 flex gap-8">
      {/* Left Column */}
      <div className="w-full flex justify-center">
        <div className="flex flex-col items-center space-y-6">
          {/* Company Header Card */}
          <div className="w-[737px] bg-white rounded-xl border border-[#e0e0e0] shadow-sm px-6 pt-6 pb-4 relative">
            {/* Company Logo */}
            <img
              src={companyLogo}
              alt="Company Logo"
              className="w-[30px] h-[30px] rounded-full border border-[#4F4F50] absolute top-[17.5px] left-[23.5px] object-cover"
            />

            {/* Company Name */}
            <div className="flex justify-center mt-[4px]">
              <h2 className="font-urbanist font-semibold text-[28px] leading-[100%] text-[#202022]">
                {company.name}
              </h2>
            </div>

            {/* Divider */}
            <hr className="mt-4 border border-[#787878] border-opacity-50" />

            {/* Company Stats */}
            <div className="flex justify-center gap-8 mt-6 text-[16px] text-[#949392] font-urbanist font-semibold">
              <span className="flex items-center gap-1">
                <FaUsers className="text-[#949494]" />
                Members - {company.members}
              </span>
              <span className="flex items-center gap-1">
                <span className="text-[#2FCB00]">●</span> Active - {company.active}
              </span>
              <span className="flex items-center gap-1">
                <IoIosAddCircleOutline className="text-[#949494]" />
                Posts - {company.posts}
              </span>
            </div>
          </div>

          {/* Thought Input */}
          <input
            type="text"
            placeholder="Share your thoughts"
            className="w-[612px] h-[62px] bg-white border border-[#d0d0d0] rounded-full px-6 py-4 text-[16px] placeholder:text-[#949494] font-urbanist focus:outline-none"
          />

          {/* Tab Selector */}
          <div className="w-[612px] border-b flex gap-6 font-urbanist font-semibold text-sm mt-1 mb-1">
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
          <div className="w-[737px] space-y-4">
            {posts.map((post) => (
              <CommunityPostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="w-[300px] pt-[10px]">
        <WeeklyUpdates />
      </div>
    </div>
  );
};

export default CommunityFeed;
