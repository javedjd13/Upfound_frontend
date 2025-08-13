// organisms/MobileCommentDrawer.jsx - Mobile Comment Drawer with Original UI
import React, { useState, useEffect } from "react";
import { useComments } from "../../hooks/useComments";
import sendIcon from "../../assets/Vector.svg";

export const MobileCommentDrawer = ({
  onClose,
  currentUser,
  variant = "jobseeker",
  initialComments = [],
  className = "",
}) => {
  const [inputValue, setInputValue] = useState("");
  const [expandedComments, setExpandedComments] = useState({});

  const {
    comments,
    replies,
    activeReplyBox,
    addComment,
    addReply,
    toggleLike,
    setActiveReply,
  } = useComments(initialComments);

  // Close drawer if background is clicked
  const handleBackgroundClick = (e) => {
    if (e.target.id === "drawer-bg") {
      onClose();
    }
  };

  // Prevent scrolling behind the drawer
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  const handleSubmit = () => {
    if (inputValue.trim()) {
      addComment(inputValue, currentUser);
      setInputValue("");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSubmit();
    }
  };

  const toggleReplies = (index) => {
    setExpandedComments((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const formatTime = (timestamp) => {
    if (!timestamp) return "1:20";
    const date = new Date(timestamp);
    const hours = date.getHours();
    const minutes = date.getMinutes();
    return `${hours}:${minutes.toString().padStart(2, "0")}`;
  };

  return (
    <div
      id="drawer-bg"
      onClick={handleBackgroundClick}
      className="fixed inset-0 bg-black/50 z-50"
    >
      <div className="absolute bottom-0 w-full bg-white rounded-t-2xl max-h-[90%] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b border-[#949494]">
          <h2 className="text-base font-bold text-black">Comments</h2>
          <button onClick={onClose} className="text-2xl font-light">
            ×
          </button>
        </div>

        {/* Comments */}
        <div className="px-4 pt-4 pb-8 space-y-6 mb-12.5">
          {comments.length > 0 ? (
            comments.map((comment, index) => (
              <div key={comment.id || index} className="relative">
                <div className="flex items-start gap-3">
                  <img
                    src={comment.user.avatar || comment.user.user}
                    alt="user"
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <p className="text-base font-bold text-black">
                      {comment.user.name}
                    </p>
                    <div className="flex justify-between items-center">
                      <p className="text-xs text-[#000000]">
                        {formatTime(comment.timestamp)}
                      </p>
                      <button
                        onClick={() => toggleLike(index)}
                        className="text-xs text-[#000000] flex items-center gap-1"
                      >
                        <span
                          className={`text-xl ${comment.isLiked ? "♥" : "♡"}`}
                        >
                          {comment.isLiked ? "♥" : "♡"}
                        </span>
                        {comment.likes > 0 && comment.likes}
                      </button>
                    </div>
                    <p className="text-xs text-[#111115] leading-snug mt-1">
                      {comment.text}
                    </p>
                    {replies[index] && replies[index].length > 0 && (
                      <button
                        onClick={() => toggleReplies(index)}
                        className="text-[10px] text-[#949494] mt-2"
                      >
                        {expandedComments[index]
                          ? "Hide replies"
                          : `See reply (${replies[index].length})`}
                      </button>
                    )}
                  </div>
                </div>

                {/* Replies */}
                {expandedComments[index] &&
                  replies[index] &&
                  replies[index].length > 0 && (
                    <div className="ml-12 mt-4 space-y-4">
                      {replies[index].map((reply, rIdx) => (
                        <div
                          key={reply.id || rIdx}
                          className="flex items-start gap-3"
                        >
                          <img
                            src={reply.user.avatar || reply.user.user}
                            alt="reply-user"
                            className="w-8 h-8 rounded-full object-cover"
                          />
                          <div>
                            <p className="text-sm font-bold text-black">
                              {reply.user.name}
                            </p>
                            <p className="text-[10px] text-[#111115]">
                              {reply.text}
                            </p>
                            <button
                              onClick={() => setActiveReply(index)}
                              className="text-[10px] text-[#949494] mt-1"
                            >
                              Reply
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                {/* Reply Input */}
                {activeReplyBox === index && (
                  <div className="ml-12 mt-4 flex items-center gap-2">
                    <img
                      src={currentUser.avatar || currentUser.user}
                      alt="current-user"
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <div className="flex-1 flex items-center gap-2">
                      <input
                        type="text"
                        placeholder="Write your reply..."
                        className="flex-1 border border-[#949494] rounded-full px-4 py-1 text-xs outline-none"
                        onKeyPress={(e) => {
                          if (e.key === "Enter" && e.target.value.trim()) {
                            addReply(index, e.target.value.trim(), currentUser);
                            e.target.value = "";
                          }
                        }}
                      />
                      <button
                        onClick={(e) => {
                          const input =
                            e.target.parentElement.querySelector("input");
                          if (input.value.trim()) {
                            addReply(index, input.value.trim(), currentUser);
                            input.value = "";
                          }
                        }}
                        className="bg-[#f15a24] text-white rounded-full w-6 h-6 flex items-center justify-center"
                      >
                        <img src={sendIcon} className="text-xs" alt="send" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))
          ) : (
            // Default example comments when no comments exist
            <>
              <div className="relative">
                <div className="flex items-start gap-3">
                  <img
                    src={currentUser.avatar || currentUser.user}
                    alt="user"
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <p className="text-base font-bold text-black">
                      Vishnu Hareesh
                    </p>
                    <div className="flex justify-between items-center">
                      <p className="text-xs text-[#000000]">1:20</p>
                      <p className="text-xs text-[#000000] flex items-center gap-1">
                        <span className="text-xl">♡</span> 100
                      </p>
                    </div>
                    <p className="text-xs text-[#111115] leading-snug mt-1">
                      Amazing achievement! Your dedication to innovation in
                      healthcare is truly inspiring. Here's to many more
                      groundbreaking projects!
                    </p>
                    <button className="text-[10px] text-[#949494] mt-2">
                      See reply (2)
                    </button>
                  </div>
                </div>

                {/* Example Replies */}
                <div className="ml-12 mt-4 space-y-4">
                  {["Tyler", "Dhruva"].map((name, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <img
                        src={currentUser.avatar || currentUser.user}
                        alt="reply-user"
                        className="w-8 h-8 rounded-full object-cover"
                      />
                      <div>
                        <p className="text-sm font-bold text-black">{name}</p>
                        <p className="text-[10px] text-[#949494]">
                          Great News!
                        </p>
                        <button className="text-[10px] text-[#949494] mt-1">
                          Reply
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Second Example Comment */}
              <div className="relative">
                <div className="flex items-start gap-3">
                  <img
                    src={currentUser.avatar || currentUser.user}
                    alt="user"
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-bold text-black">Babu Anthony</p>
                    <div className="flex justify-between items-center">
                      <p className="text-xs text-[#000000]">1:20</p>
                      <p className="text-xl text-[#000000]">♡</p>
                    </div>
                    <p className="text-xs text-[#111115] leading-snug mt-1">
                      Amazing achievement! Your dedication to innovation...
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Comment Input */}
        <div className="fixed bottom-0 left-0 w-full bg-white p-3 border-[#949494] border-t flex items-center gap-2">
          <input
            type="text"
            placeholder="Write your comment"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1 border border-[#949494] rounded-full px-4 py-2 text-sm outline-none"
          />
          <button
            onClick={handleSubmit}
            disabled={!inputValue.trim()}
            className="ml-3 font-urbanist bg-[#f15a24] text-white rounded-full md:w-8 md:h-8 flex h-6 w-6 items-center justify-center disabled:opacity-50"
          >
            <img src={sendIcon} className="text-sm" alt="send" />
          </button>
        </div>
      </div>
    </div>
  );
};
