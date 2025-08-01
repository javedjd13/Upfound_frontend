import { BsThreeDots } from "react-icons/bs";
import { useState } from "react";
import { FaRegHeart, FaRegComment } from "react-icons/fa";
import { IoCheckmarkCircleSharp } from "react-icons/io5";
import { MdOutlineIosShare } from "react-icons/md";
import profileImage from "../../assets/user.jpg";

const CommunityPostCard = ({ post }) => {
  const [showComments, setShowComments] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleComments = () => {
    setShowComments((prev) => !prev);
  };
  const toggleMenu = () => {
  setIsMenuOpen((prev) => !prev);
};

  return (
    <div
      key={post.id}
      className="bg-white border border-[#DCDCDC] rounded-[10px] px-6 py-5 mb-6 shadow-sm"
      style={{ width: "737px" }}
    >
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-start gap-4">
          <img
            src={profileImage}
            alt={post.user.name}
            className="rounded-full object-cover border border-[#949494]"
            style={{
              width: "69px",
              height: "69px",
            }}
          />
          <div className="pt-1">
            <h2 className="font-urbanist font-extrabold text-[20px] text-[#111115] leading-none flex items-center gap-1 mb-1">
              {post.user.name}
              {post.user.isVerified && (
                <IoCheckmarkCircleSharp
                  className="text-[#0079FF]"
                  style={{ width: "20px", height: "20px" }}
                />
              )}
            </h2>
            <div className="flex items-center gap-2 text-sm text-[#949494]">
              <span className="font-semibold">{post.user.role}</span>
              {post.user.time && (
                <span className="text-[12px] text-gray-400">• {post.user.time}</span>
              )}
            </div>
          </div>
        </div>

        <div className="relative">
  <BsThreeDots
    className="text-gray-500 text-xl cursor-pointer"
    onClick={toggleMenu}
  />
  {isMenuOpen && (
    <div className="absolute right-0 mt-2 w-36 bg-white rounded-xl shadow-xl p-2 z-10 space-y-1">
      <button className="block w-full text-left text-sm text-[#111115] hover:bg-gray-100 rounded px-3 py-1">
        Delete
      </button>
      <button className="block w-full text-left text-sm text-[#111115] hover:bg-gray-100 rounded px-3 py-1">
        Block
      </button>
      <button className="block w-full text-left text-sm text-[#111115] hover:bg-gray-100 rounded px-3 py-1">
        Pin Post
      </button>
    </div>
  )}
</div>

      </div>

      {/* Content */}
      <p className="text-[16px] font-urbanist font-medium text-[#333] mb-3 leading-snug">
        {post.content}
      </p>

      {/* Hashtags */}
      <div className="text-[14px] text-[#0079FF] font-medium mb-4">
        {post.hashtags.map((tag) => (
          <span key={tag} className="mr-3">
            {tag}
          </span>
        ))}
      </div>

      <hr className="border-gray-200 mb-3" />

      {/* Action Buttons */}
      <div className="flex justify-around mt-3">
        <button className="flex items-center gap-2 text-sm font-medium text-[#111115] hover:text-blue-600 transition">
          <FaRegHeart className="w-[20px] h-[20px]" /> Like
        </button>
        <button
          onClick={toggleComments}
          className="flex items-center gap-2 text-sm font-medium text-[#111115] hover:text-blue-600 transition"
        >
          <FaRegComment className="w-[20px] h-[20px]" /> Comment
        </button>
        <button className="flex items-center gap-2 text-sm font-medium text-[#111115] hover:text-blue-600 transition">
          <MdOutlineIosShare className="w-[20px] h-[20px]" /> Share
        </button>
      </div>

      {/* Comments */}
      {showComments && (
  <div className="mt-6 space-y-5">
    {/* Comment Input */}
    <div className="flex gap-3 items-start">
      <img
        src={profileImage}
        alt="Your profile"
        className="w-9 h-9 rounded-full object-cover mt-1"
      />
      <input
        type="text"
        placeholder="Write your comment..."
        className="flex-1 h-[45px] px-5 py-2 text-sm border border-gray-300 rounded-full bg-white placeholder:text-gray-500 focus:outline-none focus:border-[#0079FF]"
      />
    </div>

    {/* Comments List */}
    <div className="space-y-4">
      {post.comments?.map((comment) => (
        <div
          key={comment.id}
          className="flex items-start gap-3 p-4 rounded-md border border-[#E2E2E2] bg-white shadow-sm"
        >
          <img
            src={ profileImage}
            alt={comment.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div className="flex flex-col">
            <div className="mb-1">
              <p className="font-semibold text-[15px] text-[#111] leading-tight">
                {comment.name}
                <span className="text-sm font-normal text-[#777] ml-1">· 2nd</span>
              </p>
              <p className="text-[13px] text-[#999]">{comment.role}</p>
            </div>
            <p className="text-[15px] text-[#444] mb-2">{comment.text}</p>
            <div className="flex gap-4 text-[14px] text-[#999] font-medium">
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
