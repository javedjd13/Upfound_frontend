import { BsThreeDotsVertical } from "react-icons/bs";
import { FaRegHeart } from "react-icons/fa";
import ProfileIcon from "../../assets/profilelogoo.jpg"; // use your actual profile image
import commentIcon from "../../assets/frameComment.svg";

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
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <h2 className="text-[15px] font-semibold">{data.name}</h2>
            <p className="text-[13px] text-[#555]">{data.designation}</p>
            <p className="text-[12px] text-[#949494] mt-1">{data.time}</p>
          </div>
        </div>
        <BsThreeDotsVertical className="text-[#949494] text-lg cursor-pointer" />
      </div>

      {/* Description */}
      <p className="mt-4 text-[15px] text-[#555]">{data.desc}</p>

      {/* Divider */}
      <hr className="my-4 border-gray-300" />

      {/* Footer Buttons */}
      <div className="flex justify-around text-sm font-semibold text-[#111115]">
        <button className="flex items-center gap-2">
          <FaRegHeart />
          Like
        </button>
        <button className="flex items-center gap-2">
          <img src={commentIcon} alt="comment" className="w-4 h-4" />
          Comment
        </button>
        <button className="flex items-center gap-2">
          <img src={shareIcon} alt="share" className="w-4 h-4" />
          Share
        </button>
      </div>
    </div>
  );
};

export default CommentCard;
