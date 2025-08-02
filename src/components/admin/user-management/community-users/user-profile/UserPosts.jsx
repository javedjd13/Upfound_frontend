import React, { useState } from "react";
import { BsThreeDots } from "react-icons/bs";
import { FaRegHeart, FaRegComment } from "react-icons/fa";
import { IoCheckmarkCircleSharp } from "react-icons/io5";
import { MdOutlineIosShare } from "react-icons/md";
import profileImage from "../../../../../assets/user.jpg"; // fallback

const UserPosts = ({ posts, name, role, avatar, isVerified }) => {
  const [activeDropdownId, setActiveDropdownId] = useState(null);

  return (
    <>
      {posts.map((post) => (
        <div
          key={post.id}
          className="bg-white border border-[#DCDCDC] rounded-[9px] px-4 sm:px-6 py-5 mb-5 w-full max-w-[737px]"
        >
          {/* Header */}
          <div className="flex  sm:flex-row justify-between items-start sm:items-center gap-3">
            <div className="flex items-start gap-3 sm:gap-4">
              <img
                src={profileImage}
                alt={name}
                className="rounded-full object-cover border border-[#949494] w-6 h-6 sm:w-14 sm:h-14"
              />
              <div className="pt-0.5">
                <h2 className="font-urbanist font-extrabold text-[12px] sm:text-[20px] text-[#111115] flex items-center gap-1 mb-1 leading-tight">
                  {name}
                  {isVerified && (
                    <IoCheckmarkCircleSharp className="text-blue-500 text-[18px] sm:text-[20px]" />
                  )}
                </h2>
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="font-urbanist text-[10px] sm:text-[16px] font-semibold text-[#949494]">
                    {role}
                  </p>
                  <span className="text-[10px] text-gray-400">
                    • {post.timestamp}
                  </span>
                </div>
              </div>
            </div>

            {/* Options Dropdown */}
            <div className="relative self-end sm:self-auto">
              <button
                className="text-gray-400"
                onClick={() =>
                  setActiveDropdownId(
                    activeDropdownId === post.id ? null : post.id
                  )
                }
              >
                <BsThreeDots className="text-lg sm:text-xl" />
              </button>

              {activeDropdownId === post.id && (
                <div className="absolute right-0 mt-2 w-36 sm:w-40 bg-white rounded-xl shadow-lg p-2 z-10">
                  <button className="block w-full text-left text-sm text-[#111115] hover:bg-gray-100 rounded px-2 py-1">
                    Delete
                  </button>
                  <button className="block w-full text-left text-sm text-[#111115] hover:bg-gray-100 rounded px-2 py-1">
                    Block
                  </button>
                  <button className="block w-full text-left text-sm text-[#111115] hover:bg-gray-100 rounded px-2 py-1">
                    Pin post
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Content */}
          <p className="mt-4 text-[10px] sm:text-[16px] font-urbanist font-semibold text-[#949494] leading-snug">
            {post.content}
          </p>

          {/* Hashtags */}
          <div className="text-[#3A3ADB] text-[10px] sm:text-[16px] font-urbanist font-semibold mt-2 flex flex-wrap gap-1">
            {post.hashtags.map((tag) => (
              <span key={tag}>#{tag}</span>
            ))}
          </div>

          <hr className="mt-4 border-gray-200" />

          {/* Action Buttons */}
          <div className="flex  sm:flex-row justify-around items-start sm:items-center mt-4 pt-2 gap-2 sm:gap-0">
            <button className="flex items-center gap-2 text-[8px] sm:text-[16px] font-urbanist font-semibold text-[#111115]">
              <FaRegHeart className="w-[11px] h-[11px] sm:w-[20px] sm:h-[20px]" /> Like
            </button>
            <button className="flex items-center gap-2 text-[8px] sm:text-[16px] font-urbanist font-semibold text-[#111115]">
              <FaRegComment className="w-[11px] h-[11px] sm:w-[20px] sm:h-[20px]" /> Comment
            </button>
            <button className="flex items-center gap-2 text-[8px] sm:text-[16px] font-urbanist font-semibold text-[#111115]">
              <MdOutlineIosShare className="w-[11px] h-[11px] sm:w-[20px] sm:h-[20px]" /> Share
            </button>
          </div>
        </div>
      ))}
    </>
  );
};

export default UserPosts;
