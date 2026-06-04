import { useState } from "react";
import { BiRightArrowAlt } from "react-icons/bi";

const ReplyCommentBox = ({
  userImage,
  userName,
  userDesignation,
  initialComments = [],
}) => {
  const [comments, setComments] = useState(initialComments);
  const [commentText, setCommentText] = useState("");
  const [replies, setReplies] = useState({});
  const [replyText, setReplyText] = useState({});
  const [activeReplyBox, setActiveReplyBox] = useState(null);

  const handlePostComment = () => {
    if (!commentText.trim()) return;
    setComments([...comments, commentText]);
    setCommentText("");
  };

  const handleReplyPost = (index) => {
    if (!replyText[index]?.trim()) return;
    const updatedReplies = { ...replies };
    if (!updatedReplies[index]) updatedReplies[index] = [];
    updatedReplies[index].push(replyText[index]);
    setReplies(updatedReplies);
    setReplyText({ ...replyText, [index]: "" });
    setActiveReplyBox(null);
  };

  return (
    <div className="space-y-4">
      {/* Comment Input */}
      <div className="flex items-start gap-3 w-full">
        <img
          src={userImage}
          alt="user"
          className="w-10 h-10 rounded-full object-cover"
        />
        <div className="flex-1 bg-[#F9F9F9] border border-[#949494] rounded-full px-4 py-2 flex items-center">
          <input
            type="text"
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Drop your comment"
            className="flex-1 bg-transparent outline-none text-sm"
          />
          <button
            onClick={handlePostComment}
            className="flex items-center bg-[#F25A29] text-white px-3 py-1 rounded-full text-sm font-semibold ml-2"
          >
            Post <BiRightArrowAlt className="ml-1" />
          </button>
        </div>
      </div>

      {/* Comments List */}
      {comments.map((comment, index) => (
        <div
          key={index}
          className="flex gap-3 border border-[#949494] rounded-xl p-4 bg-white shadow-sm"
        >
          <img
            src={userImage}
            alt="user"
            className="w-10 h-10 rounded-full object-cover"
          />
          <div className="flex flex-col">
            <p className="text-sm font-semibold">{userName}</p>
            <p className="text-xs text-[#949494]">{userDesignation}</p>
            <p className="text-sm mt-1">{comment}</p>
            <div className="flex gap-4 mt-2 text-sm text-[#FA003F]">
              <button>Like</button>
              <button
                onClick={() => setActiveReplyBox(index)}
                className="text-[#949494]"
              >
                Reply
              </button>
            </div>

            {/* Reply Box */}
            {activeReplyBox === index && (
              <div className="mt-2 flex items-start gap-2  flex-col">
                <img
                  src={userImage}
                  className="w-8 h-8 rounded-full object-cover"
                  alt="reply-avatar"
                />
                <div className="flex-1 bg-[#F9F9F9] border border-gray-300 rounded-full px-3 py-1 flex items-center">
                  <input
                    type="text"
                    placeholder="Write a reply..."
                    value={replyText[index] || ""}
                    onChange={(e) =>
                      setReplyText({ ...replyText, [index]: e.target.value })
                    }
                    className="flex-1 bg-transparent outline-none text-sm"
                  />
                  <button
                    onClick={() => handleReplyPost(index)}
                    className="text-white bg-[#F25A29] text-sm font-semibold px-3 py-1 rounded-full ml-2"
                  >
                    Post
                  </button>
                </div>
              </div>
            )}

            {/* Replies */}
            {replies[index]?.length > 0 && (
              <div className="mt-3 ml-8 space-y-2">
                {replies[index].map((reply, rIdx) => (
                  <div key={rIdx} className="flex items-start gap-2  flex-col">
                    <img
                      src={userImage}
                      className="w-8 h-8 rounded-full object-cover"
                      alt="reply-avatar"
                    />
                    <div className="bg-[#F5F5F5] px-3 py-2 rounded-xl border border-gray-200">
                      <p className="text-sm font-semibold">{userName}</p>
                      <p className="text-sm text-[#949494]">{reply}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ReplyCommentBox;
