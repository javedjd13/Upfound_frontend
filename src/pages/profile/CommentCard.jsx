import { BsThreeDotsVertical } from "react-icons/bs";
import ProfileIcon from "../../assets/profilelogoo.jpg"; // use your actual profile image
import commentIcon from "../../assets/frameComment.svg";
import heartIcon from "../../assets/icons/heart (1).svg";

import shareIcon from "../../assets/share.svg";

const CommentCard = ({ data }) => {
  return (
    <div className="w-full bg-white border border-gray-200 shadow rounded-xl px-6 py-4">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div className="flex gap-3">
          <img
            src={ProfileIcon}
            alt="user"
            className="md:w-12 md:h-12 w-6 h-6 rounded-full object-cover"
          />
          <div>
            <h2 className="md:text-[1rem] text-[.75rem] text-[#111115] font-semibold">
              {data.name}
            </h2>
            <p className="md:text-[.75rem] text-[.4375rem] text-[#949494]">
              {data.designation}
            </p>
            <p className="md:text-[.625rem] text-[.625rem] text-[#949494] mt-1">
              {data.time}
            </p>
          </div>
        </div>
        <BsThreeDotsVertical className="text-[#949494] md:text-lg text-xs cursor-pointer" />
      </div>

      {/* Description */}
      <p className="mt-4 md:text-[1rem] text-[.625rem] text-[#555]">
        {data.desc}
      </p>

      {/* Divider */}
      <hr className="my-4 border-[#949494]" />

      {/* Footer Buttons */}
      <div className="flex justify-around md:text-[1rem] text-[.5rem] font-semibold text-[#111115]">
        <button className="flex items-center gap-2">
          <img
            src={heartIcon}
            alt="heartIcon"
            className="h-[.6875rem] w-[.6875rem]  md:w-6 md:h-6"
          />
          Like
        </button>
        <button className="flex items-center gap-2">
          <img
            src={commentIcon}
            alt="comment"
            className="md:w-6 md:h-6 w-[.6875rem] h-[.6875rem]"
          />
          Comment
        </button>
        <button className="flex items-center gap-2">
          <img
            src={shareIcon}
            alt="share"
            className="md:w-6 md:h-6 w-[.6875rem] h-[.6875rem]"
          />
          Share
        </button>
      </div>
    </div>
  );
};

export default CommentCard;
