// Updated SinglePost.jsx - Using the new Comment System
import React, { useState } from 'react';
import { BsThreeDotsVertical } from "react-icons/bs";
import { FaHeart } from "react-icons/fa";
import { useNavigate } from "react-router";
import { CommentSection } from '../../components/organisms/CommentSection';
import { MobileCommentDrawer } from '../organisms/MobileCommentDrawer';
import commentIcon from "../../assets/frameComment.svg";
import shareIcon from "../../assets/share.svg";

const SinglePost = ({ data, onProfileClick }) => {
  const [showCommentSection, setShowCommentSection] = useState(false);
  const [showMobileDrawer, setShowMobileDrawer] = useState(false);
  const navigate = useNavigate();

  const handleCommentClick = () => {
    if (window.innerWidth < 640) {
      setShowMobileDrawer(true);
    } else {
      setShowCommentSection(true);
    }
  };

  return (
    <div className="flex flex-col gap-4 rounded-2xl p-4 w-full bg-white border-[0.5px] border-[#949392] shadow-[0_4px_20px_0px_rgba(0,0,0,0.1)]">
      {/* Top Section */}
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-3">
          <img
            src={data.user}
            alt={data.name}
            className="md:w-12 md:h-12 h-6 w-6 rounded-full object-cover cursor-pointer"
            onClick={onProfileClick}
          />
          <div>
            <h2 className="font-urbanist font-semibold md:text-[16px] text-[.75rem] leading-[100%] tracking-[0px] text-[#111115] mb-1">
              {data.name}
            </h2>
            <p className="font-urbanist font-medium md:text-[12px] text-[8px] leading-[100%] tracking-[0px] text-[#949494]">
              {data.designation}
            </p>
            <p className="font-urbanist font-semibold md:text-[10px] text-[8px] leading-[100%] tracking-[0px] text-[#949494] mt-1">
              8hr ago
            </p>
          </div>
        </div>
        <BsThreeDotsVertical className="text-[#949494] md:text-lg text-xs cursor-pointer" />
      </div>

      {/* Description */}
      <div className="font-urbanist font-medium md:text-base text-[.625rem] leading-[100%] tracking-[0px] text-[#949494] whitespace-pre-line">
        {data.desc}
        <br />
        <span className="text-[#3A3ADB] font-urbanist font-medium md:text-base text-[10px] leading-[100%] tracking-[0px] whitespace-pre-line mt-1">
          {data.tag}
        </span>
      </div>

      {/* Footer actions */}
      <div className="flex items-center justify-around border-t border-[#949494] pt-3 text-sm text-[#949494]">
        <button className="flex items-center gap-1 font-urbanist font-semibold md:text-[16px] text-[8px] leading-[100%] tracking-[0px] text-[#111115] transition">
          <FaHeart className="md:text-lg text-[11px] text-[#FA003F]" />
          Like
        </button>
        <button
          onClick={handleCommentClick}
          className="flex items-center gap-1 font-urbanist font-semibold md:text-[16px] text-[8px] leading-[100%] tracking-[0px] text-[#111115] transition"
        >
          <img
            src={commentIcon}
            alt="comment"
            className="md:h-6 md:w-6 h-2.5 w-2.5"
          />
          Comment
        </button>
        <button className="flex items-center gap-1 font-urbanist font-semibold md:text-[16px] text-[8px] leading-[100%] tracking-[0px] text-[#111115] transition">
          <img
            src={shareIcon}
            alt="shareIcon"
            className="md:h-6 md:w-6 h-2.5 w-2.5"
          />
          Share
        </button>
      </div>

      {/* Desktop/Tablet Comment Section */}
      <div className="hidden sm:block">
        {showCommentSection && (
          <CommentSection 
            currentUser={{
              name: data.name,
              designation: data.designation,
              avatar: data.user
            }}
            variant="single"
            onProfileClick={onProfileClick}
            showInput={true}
          />
        )}
      </div>

      {/* Mobile Drawer */}
      {showMobileDrawer && (
        <MobileCommentDrawer
          onClose={() => setShowMobileDrawer(false)}
          currentUser={{
            name: data.name,
            designation: data.designation,
            avatar: data.user
          }}
          variant="single"
        />
      )}
    </div>
  );
};

export default SinglePost;