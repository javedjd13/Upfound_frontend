import React, { useState, useRef, useEffect } from "react";
import { BsThreeDotsVertical } from "react-icons/bs";
import { FaRegHeart, FaHeart } from "react-icons/fa";
import { CommentSection } from "../../components/organisms/CommentSection";
import { MobileCommentDrawer } from "../../components/organisms/MobileCommentDrawer";
import commentIcon from "../../assets/frameComment.svg";
import shareIcon from "../../assets/share.svg";
import profileLogo from "../../assets/profilelogoo.jpg";
import useOutsideClick from "../../hooks/useOutsideClick";
import toast from "react-hot-toast";

const JobseekerPost = () => {
  const [showCommentSection, setShowCommentSection] = useState(false);
  const [showMobileDrawer, setShowMobileDrawer] = useState(false);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(12);
  const [menuOpen, setMenuOpen] = useState(false);

  const menuRef = useRef(null);

  const user = {
    name: "Vyshnav M",
    designation: "HR | Hiring Specialist | Tech",
    avatar: profileLogo,
    desc: "Thrilled to share our team's cutting-edge health tech project leveraging AI to improve patient outcomes! By analyzing large datasets, we're providing healthcare pros with valuable insights to inform their decision-making. Proud to be part of a community pushing the boundaries of what's possible in healthcare!",
    tags: ["#healthtech", "#AI", "#innovation"],
  };

  // Handle Comment Click
  const handleCommentClick = () => {
    if (window.innerWidth < 640) {
      setShowMobileDrawer(true);
    } else {
      setShowCommentSection((prev) => !prev);
    }
  };

  // Handle Like Click
  const handleLikeClick = () => {
    setLiked((prev) => !prev);
    setLikeCount((prev) => (liked ? prev - 1 : prev + 1));
  };

  // handle share click
  const handleShareClick = () => {
    toast.success("Post link copied to clipboard (demo)");
  };

  // handle update click
  const handleUpdate = () => {
    toast.success("Post updated successfully!");
    setMenuOpen(false);
  };

  // handle delete click
  const handleDelete = () => {
    // Logic to delete the post goes here

    toast.success("Post deleted successfully!");
    // Close the menu after deletion
    setMenuOpen(false);
  };

  // Close menu when clicking outside
  useOutsideClick(menuRef, () => setMenuOpen(false));

  const currentUser = {
    id: 1,
    name: "John Doe",
    avatar: "/path/to/avatar.jpg",
  };

  const initialComments = [
    {
      id: 1,
      text: "This is a parent comment",
      user: {
        id: 2,
        name: "Jane Smith",
        avatar: "/path/to/jane-avatar.jpg",
      },
      timestamp: "2025-08-26T10:00:00Z",
      likes: 5,
      isLiked: false,
      replies: [
        {
          id: 2,
          text: "This is a reply",
          user: {
            id: 3,
            name: "Bob Johnson",
            avatar: "/path/to/bob-avatar.jpg",
          },
          timestamp: "2025-08-26T10:15:00Z",
          likes: 2,
          isLiked: true,
          replies: [],
        },
      ],
    },
  ];
  return (
    <div className="w-full mx-auto bg-white border border-gray-200 shadow-md rounded-xl px-6 py-4 relative">
      {/* Post Header */}
      <div className="flex justify-between items-start">
        <div className="flex gap-4">
          <img
            src={user.avatar}
            alt="profile"
            className="md:w-[4.3125rem] md:h-[4.3125rem] max-sm:w-6 max-sm:h-6 rounded-full object-cover"
          />
          <div>
            <h2 className="md:text-[15px] text-[.75rem] font-bold leading-tight">
              {user.name}
            </h2>
            <p className="md:text-[13px] text-[9px] text-[#949494] leading-tight font-urbanist">
              {user.designation}
            </p>
            <p className="md:text-[12px] text-[9px] text-[#949494] mt-1">
              8hr ago
            </p>
          </div>
        </div>

        {/* 3-dot menu */}
        <div className="relative" ref={menuRef}>
          <BsThreeDotsVertical
            className="text-[#949494] mt-1 md:text-lg text-xs cursor-pointer"
            onClick={() => setMenuOpen((prev) => !prev)}
          />
          {menuOpen && (
            <div className="absolute right-0 mt-2 w-28 bg-white border border-gray-200 shadow-md rounded-lg z-10">
              <button
                onClick={handleUpdate}
                className="block w-full text-left px-4 py-2 text-sm "
              >
                Update
              </button>
              <button
                onClick={handleDelete}
                className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 text-[#FA003F]"
              >
                Delete
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Post Content */}
      <p className="md:mt-4 mt-2 md:text-[15px] text-[.625rem] font-urbanist text-[#949494] leading-relaxed">
        {user.desc}
        {user.tags.map((tag, i) => (
          <span key={i} className="text-[#3A3ADB] font-semibold ml-1">
            {tag}
          </span>
        ))}
      </p>

      <hr className="my-4 border-t border-gray-300" />

      {/* Post Actions */}
      <div className="flex justify-around text-sm text-[#111115] font-semibold">
        {/* Like */}
        <button
          onClick={handleLikeClick}
          className="flex items-center gap-2 md:text-[16px] text-[.5rem]"
        >
          {liked ? (
            <FaHeart className="text-red-500 md:text-[1.5rem] text-[.6875rem]" />
          ) : (
            <FaRegHeart className="text-[#111115] md:text-[1.5rem] text-[.6875rem]" />
          )}
          Like ({likeCount})
        </button>

        {/* Comment */}
        <button
          onClick={handleCommentClick}
          className="flex items-center gap-2 md:text-[16px] text-[.5rem]"
        >
          <img
            src={commentIcon}
            alt="comment"
            className="h-[11px] w-[11px] md:w-6 md:h-6"
          />
          Comment
        </button>

        {/* Share */}
        <button
          onClick={handleShareClick}
          className="flex items-center gap-2 md:text-[16px] text-[.5rem]"
        >
          <img
            src={shareIcon}
            alt="share"
            className="h-[11px] w-[11px] md:w-6 md:h-6"
          />
          Share
        </button>
      </div>

      {/* Desktop/Tablet Comment Section */}
      <div className="hidden sm:block">
        {showCommentSection && (
          // <CommentSection
          //   currentUser={user}
          //   variant="jobseeker"
          //   showInput={true}
          // />
          <CommentSection
            initialComments={initialComments}
            currentUser={currentUser}
            variant="single"
            showInput={true}
            onProfileClick={(userId) => console.log("Profile clicked:", userId)}
          />
        )}
      </div>

      {/* Mobile Drawer */}
      {showMobileDrawer && (
        <MobileCommentDrawer
          onClose={() => setShowMobileDrawer(false)}
          currentUser={user}
          variant="jobseeker"
        />
      )}
    </div>
  );
};

export default JobseekerPost;
