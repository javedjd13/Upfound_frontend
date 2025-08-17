import { useState } from "react";
import toast from "react-hot-toast";
import PostHeader from "./PostHeader";
import PostContent from "./PostContent";
import PostActions from "./PostActions";
import { CommentSection } from "./organisms/CommentSection";
import { MobileCommentDrawer } from "./organisms/MobileCommentDrawer";

const ReusablePostCard = ({ user, desc, tags, onEdit, onDelete }) => {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(10);
  const [showComments, setShowComments] = useState(false);
  const [mobileDrawer, setMobileDrawer] = useState(false);

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount((prev) => (liked ? prev - 1 : prev + 1));
  };

  const handleComment = () => {
    if (window.innerWidth < 640) setMobileDrawer(true);
    else setShowComments(!showComments);
  };

  return (
    <div className="w-full bg-white border border-gray-200 rounded-xl shadow p-4">
      <PostHeader user={user} time="8hr ago" onEdit={onEdit} onDelete={onDelete} />
      <PostContent desc={desc} tags={tags} />

      <hr className="my-3 border-gray-300" />

      <PostActions
        liked={liked}
        likeCount={likeCount}
        onLike={handleLike}
        onComment={handleComment}
        onShare={() => toast("Share feature coming soon 🚀")}
      />

      {/* Desktop Comment Section */}
      {showComments && (
        <div className="hidden sm:block mt-4">
          <CommentSection currentUser={user} variant="default" showInput />
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileDrawer && (
        <MobileCommentDrawer
          onClose={() => setMobileDrawer(false)}
          currentUser={user}
          variant="default"
        />
      )}
    </div>
  );
};

export default ReusablePostCard;
