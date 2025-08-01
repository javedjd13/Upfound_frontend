import React, { useState } from "react";
import { BsThreeDots } from "react-icons/bs";
import { FaRegHeart, FaRegComment } from "react-icons/fa";
import { IoCheckmarkCircleSharp } from "react-icons/io5";
import { MdOutlineIosShare } from "react-icons/md";
import profileImage from "../../../assets/user.jpg"; // fallback

const UserPosts = ({ posts, name, role, avatar, isVerified }) => {
  const [activeDropdownId, setActiveDropdownId] = useState(null);

  return (
    <>
      {posts.map((post) => (
        <div
          key={post.id}
          className="bg-white border border-[#DCDCDC] rounded-[9px] px-6 py-5 mb-5"
          style={{ width: "737px", height: "290px" }}
        >
          {/* Header */}
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-4">
              <img
                src={profileImage}
                alt={name}
                className="rounded-full object-cover"
                style={{
                  width: "69px",
                  height: "69px",
                  border: "1.28px solid #949494",
                }}
              />
              <div className="pt-1">
                <h2 className="font-urbanist font-extrabold text-[20px] text-[#111115] leading-[100%] flex items-center gap-1 mb-1">
                  {name}
                  {isVerified && (
                    <IoCheckmarkCircleSharp
                      className="text-blue-500"
                      style={{ width: "20px", height: "20px" }}
                    />
                  )}
                </h2>
                <div className="flex items-center gap-2">
                  <p className="font-urbanist text-[16px] font-semibold text-[#949494] leading-[100%]">
                    {role}
                  </p>
                  <span className="text-[10px] text-gray-400">
                    • {post.timestamp}
                  </span>
                </div>
              </div>
            </div>

            {/* Options Dropdown */}
            <div className="relative">
              <div
                className="text-gray-400 cursor-pointer"
                style={{ width: "24px", height: "24px" }}
                onClick={() =>
                  setActiveDropdownId(
                    activeDropdownId === post.id ? null : post.id
                  )
                }
              >
                <BsThreeDots className="text-xl" />
              </div>

              {activeDropdownId === post.id && (
                <div className="absolute right-0 mt-2 w-40 bg-white rounded-xl shadow-lg p-3 z-10">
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
          <p className="mt-5 text-[16px] font-urbanist font-semibold text-[#949494] leading-[100%]">
            {post.content}
          </p>

          {/* Hashtags */}
          <span className="text-[#3A3ADB] text-[16px] font-urbanist font-semibold mt-2 space-x-1">
            {post.hashtags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </span>

          {/* Divider */}
          <hr className="mt-4 border-gray-200" />

          {/* Action Buttons */}
          <div className="flex justify-around mt-5 pt-2">
            <button className="flex items-center gap-1 text-[16px] font-urbanist font-semibold text-[#111115] leading-[100%]">
              <FaRegHeart style={{ width: "24px", height: "24px" }} /> Like
            </button>
            <button className="flex items-center gap-1 text-[16px] font-urbanist font-semibold text-[#111115] leading-[100%]">
              <FaRegComment style={{ width: "24px", height: "24px" }} /> Comment
            </button>
            <button className="flex items-center gap-1 text-[16px] font-urbanist font-semibold text-[#111115] leading-[100%]">
              <MdOutlineIosShare style={{ width: "24px", height: "24px" }} />
              Share
            </button>
          </div>
        </div>
      ))}
    </>
  );
};

export default UserPosts;
