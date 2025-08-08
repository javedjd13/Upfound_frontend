import { BsThreeDotsVertical } from "react-icons/bs";
import { FaHeart } from "react-icons/fa";
import commentIcon from "../../assets/frameComment.svg";
import shareIcon from "../../assets/share.svg";
import { useState } from "react";
import { BiRightArrowAlt } from "react-icons/bi";
import photoIcon from "../../assets/bw photo.svg";
import emojiIcon from "../../assets/emoji.svg";
import { useNavigate } from "react-router";

const SinglePost = ({ data, onProfileClick }) => {
  const [showCommentBox, setShowCommentBox] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState([]);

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
        <BsThreeDotsVertical className="text-[#949494] cursor-pointer" />
      </div>

      {/* Description */}
      <div className="font-urbanist font-medium md:text-base text-[.625rem] leading-[100%] tracking-[0px] text-[#949494] whitespace-pre-line">
        {data.desc}
        <br />
        <span className="text-[#3A3ADB] font-urbanist font-medium md:text-base text-[10px] leading-[100%] tracking-[0px]whitespace-pre-line mt-1">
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
          onClick={() => setShowCommentBox(true)}
          className="flex items-center gap-1 font-urbanist font-semibold md:text-[16px] text-[8px] leading-[100%] tracking-[0px] text-[#111115] transition"
        >
          <img
            src={commentIcon}
            alt="comment"
            className="md:h-6  md:w-6 h-2.5 w-2.5"
          />
          Comment
        </button>

        <button className="flex items-center gap-1 font-urbanist font-semibold md:text-[16px] text-[8px] leading-[100%] tracking-[0px] text-[#111115] transition">
          <img
            src={shareIcon}
            alt="shareIcon"
            className="md:h-6  md:w-6 h-2.5 w-2.5 "
          />
          Share
        </button>
      </div>
      {showCommentBox && (
        <div className="mt-4 flex items-start gap-3 w-full">
          {/* User Profile Image */}
          <img
            src={data.user}
            alt="user"
            className="w-10 h-10 rounded-full object-cover"
          />

          {/* Input with Icons and Post Button */}
          <div className="flex-1 bg-[#F9F9F9] border border-[#949494] rounded-full md:px-4 px-2 md:py-2 py-1 flex items-center">
            {/* Input Field */}
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Drop your comment"
              className="flex-1 bg-transparent outline-none font-urbanist md:text-sm text-[10px]"
            />

            {/* Image Icon */}

            <button
              type="button"
              onClick={() => {
                if (commentText.trim() !== "") {
                  setComments((prev) => [...prev, commentText.trim()]);
                  setCommentText("");
                }
              }}
              className="flex items-center bg-[#F25A29] text-white px-1 mr-1 py-1 rounded-full border-[0.2px] border-[#949494]  text-[14px] font-semibold leading-[100%] tracking-normal font-urbanist"
            >
              Post <BiRightArrowAlt className="ml-1 text-sm" />
            </button>
            {/* Emoji Icon */}
            <button
              type="button"
              className="text-xl text-gray-500 hover:text-black px-1"
            >
              <img src={emojiIcon} alt="emoji" />
            </button>
            {/* photo icons */}
            <button
              type="button"
              className="text-xl text-gray-500 hover:text-black px-1"
            >
              <img src={photoIcon} alt="photo" />
            </button>
          </div>
        </div>
      )}
      {comments.length > 0 && (
        <div className="mt-4 space-y-4">
          {comments.map((comment, index) => (
            <div
              key={index}
              className="flex gap-3 border border-[#949494] rounded-xl p-4 bg-white shadow-sm"
            >
              <img
                src={data.user}
                alt="user"
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="flex flex-col">
                <p className="text-sm font-semibold font-urbanist text-[#111115]">
                  {data.name}
                </p>
                <p className="text-xs text-[#949494] font-urbanist">
                  {data.designation}
                </p>
                <p className="text-sm mt-1 font-urbanist text-[#111115]">
                  {comment}
                </p>
                <div className="flex gap-4 mt-2 text-sm text-[#FA003F] font-urbanist">
                  <button>Like</button>
                  <button className="text-[#949494]">Reply</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SinglePost;
