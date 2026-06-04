import { BsThreeDots } from "react-icons/bs";
import { useState } from "react";
import { FaRegHeart, FaRegComment } from "react-icons/fa";
import { IoCheckmarkCircleSharp } from "react-icons/io5";
import { MdOutlineIosShare } from "react-icons/md";
import profileImage from "../../../../assets/user.jpg";

const CommunityPostCard = ({ post }) => {
  const [showComments, setShowComments] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleComments = () => setShowComments((prev) => !prev);
  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  console.log(post)

  return (
    <div className="bg-white border border-[#DCDCDC] rounded-[10px] px-4 sm:px-6 py-4 sm:py-5 mb-6 w-full max-w-[737px] shadow-sm">
      {/* Header */}
      <div className="flex justify-between items-start mb-4 gap-3">
        <div className="flex items-start gap-3 sm:gap-4">
          <img
            src={profileImage}
            alt={post.user.name}
            className="rounded-full object-cover border border-[#949494] w-9 h-9 sm:w-[69px] sm:h-[69px]"
          />
          <div className="pt-0.5">
            <h2 className="font-urbanist font-extrabold text-[12px] sm:text-[20px] text-[#111115] flex items-center gap-1 mb-1">
              {post.user.name}
              {post.user.isVerified && (
                <IoCheckmarkCircleSharp className="text-[#0079FF] text-[14px] sm:text-[20px]" />
              )}
            </h2>
            <div className="flex items-center gap-2 flex-wrap text-[10px] sm:text-sm text-[#949494] font-semibold">
              <span>{post.user.role}</span>
              {post.user.time && (
                <span className="text-gray-400 text-[9px] sm:text-[12px]">• {post.user.time}</span>
              )}
            </div>
          </div>
        </div>

        {/* Menu */}
        <div className="relative self-end sm:self-auto">
          <BsThreeDots
            className="text-gray-500 text-lg sm:text-xl cursor-pointer"
            onClick={toggleMenu}
          />
          {isMenuOpen && (
            <div className="absolute right-0 mt-2 w-32 sm:w-36 bg-white rounded-xl shadow-xl p-2 z-10 space-y-1">
              <button className="block w-full text-left text-xs sm:text-sm text-[#111115] hover:bg-gray-100 rounded px-3 py-1">Delete</button>
              <button className="block w-full text-left text-xs sm:text-sm text-[#111115] hover:bg-gray-100 rounded px-3 py-1">Block</button>
              <button className="block w-full text-left text-xs sm:text-sm text-[#111115] hover:bg-gray-100 rounded px-3 py-1">Pin Post</button>
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <p className="text-[10px] sm:text-[16px] font-urbanist font-medium text-[#333] mb-3 leading-snug">
        {post.content}
      </p>

      {/* Hashtags */}
      <div className="text-[10px] sm:text-[14px] text-[#0079FF] font-medium mb-4">
        {post.hashtags.map((tag) => (
          <span key={tag} className="mr-2 sm:mr-3">{tag}</span>
        ))}
      </div>

      <hr className="border-t border-gray-200 mb-3" />

      {/* Action Buttons */}
      <div className="flex flex-wrap justify-around sm:justify-around mt-3 gap-2">
        <button className="flex items-center gap-1 sm:gap-2 text-[8px] sm:text-sm font-medium text-[#111115]">
          <FaRegHeart className="w-[11px] h-[11px] sm:w-[20px] sm:h-[20px]" /> Like
        </button>
        <button
          onClick={toggleComments}
          className="flex items-center gap-1 sm:gap-2 text-[8px] sm:text-sm font-medium text-[#111115]"
        >
          <FaRegComment className="w-[11px] h-[11px] sm:w-[20px] sm:h-[20px]" /> Comment
        </button>
        <button className="flex items-center gap-1 sm:gap-2 text-[8px] sm:text-sm font-medium text-[#111115]">
          <MdOutlineIosShare className="w-[11px] h-[11px] sm:w-[20px] sm:h-[20px]" /> Share
        </button>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="mt-5 space-y-4">
          {/* Comment Input */}
          <div className="flex gap-2 sm:gap-3 items-start">
            <img
              src={profileImage}
              alt="Your profile"
              className="w-6 h-6 sm:w-9 sm:h-9 rounded-full object-cover mt-1"
            />
            <input
              type="text"
              placeholder="Write your comment..."
              className="flex-1 h-[30px] sm:h-[45px] px-3 sm:px-5 py-1 sm:py-2 text-[10px] sm:text-sm border border-gray-300 rounded-full bg-white placeholder:text-gray-500 focus:outline-none focus:border-[#0079FF]"
            />
          </div>

          {/* Comments List */}
          <div className="space-y-4">
            {post.comments?.map((comment) => (
              <div
                key={comment.id}
                className="flex items-start gap-2 sm:gap-3 p-2 sm:p-4 rounded-md border border-[#E2E2E2] bg-white shadow-sm"
              >
                <img
                  src={profileImage}
                  alt={comment.name}
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover"
                />
                <div className="flex flex-col">
                  <div className="mb-1">
                    <p className="font-semibold text-[12px] sm:text-[15px] text-[#111] leading-tight">
                      {comment.name}
                      <span className="text-[10px] sm:text-sm font-normal text-[#777] ml-1">· 2nd</span>
                    </p>
                    <p className="text-[10px] sm:text-[13px] text-[#999]">{comment.role}</p>
                  </div>
                  <p className="text-[12px] sm:text-[15px] text-[#444] mb-2">{comment.text}</p>
                  <div className="flex gap-3 sm:gap-4 text-[10px] sm:text-[14px] text-[#999] font-medium">
                    <button className="flex items-center gap-1 hover:text-red-500 transition-all">
                      <FaRegHeart /> Like
                    </button>
                    <span>|</span>
                    <button className="hover:text-blue-500 transition-all">Reply</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CommunityPostCard;
