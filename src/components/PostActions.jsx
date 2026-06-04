import { FaHeart, FaRegHeart } from "react-icons/fa";
import commentIcon from "../assets/frameComment.svg";
import shareIcon from "../assets/share.svg";

const PostActions = ({ liked, likeCount, onLike, onComment, onShare }) => {
  return (
    <div className="flex justify-around text-sm font-semibold text-[#111115]">
      <button onClick={onLike} className="flex items-center gap-2">
        {liked ? <FaHeart className="text-red-500" /> : <FaRegHeart />}
        Like {likeCount !== undefined && `(${likeCount})`}
      </button>
      <button onClick={onComment} className="flex items-center gap-2">
        <img
          src={commentIcon}
          alt="comment"
          className="w-4 h-4 md:w-6 md:h-6"
        />
        Comment
      </button>
      <button onClick={onShare} className="flex items-center gap-2">
        <img src={shareIcon} alt="share" className="w-4 h-4 md:w-6 md:h-6" />
        Share
      </button>
    </div>
  );
};

export default PostActions;
