// organisms/Comment.jsx - Comment Component
import { UserInfo } from "../molecules/UserInfo";
import { CommentActions } from "../molecules/CommentActions";
import { CommentInput } from "../molecules/CommentInput";

export const Comment = ({
  comment,
  index,
  user,
  replies = [],
  activeReplyBox,
  onReply,
  onToggleLike,
  onSetActiveReply,
  variant = "jobseeker", // "jobseeker" or "single"
  onProfileClick,
  className = "",
}) => {
  const getCommentContainerClasses = () => {
    if (variant === "single") {
      return "flex gap-3 border border-[#949494] rounded-xl p-4 bg-white shadow-sm flex-col items-start justify-start"; // Single variant styles
    }
    return "flex items-start gap-3 p-3 border border-gray-200 rounded-xl flex-col";
  };

  const getCommentTextClasses = () => {
    if (variant === "single") {
      return "text-sm mt-1 font-urbanist text-[#111115]";
    }
    return "md:text-xs text-[7px] mt-1";
  };

  const getReplyContainerClasses = () => {
    if (variant === "single") {
      return "mt-3 ml-8 space-y-3";
    }
    return "mt-2 ml-8 space-y-2";
  };

  const getReplyBubbleClasses = () => {
    if (variant === "single") {
      return "bg-[#F5F5F5] px-3 py-2 rounded-xl border border-gray-200";
    }
    return "bg-[#F5F5F5] md:px-3 px-1.5 md:py-2 py-1 rounded-xl border border-gray-200";
  };

  return (
    <div className={`${getCommentContainerClasses()} ${className}`}>
      {variant === "single" ? (
        <>
          <UserInfo
            user={comment.user}
            timestamp={comment.timestamp}
            avatarSize="commentSingle"
            variant="single"
            onProfileClick={onProfileClick}
          />
          <div className="flex flex-col">
            <div className="flex justify-between items-center gap-2">
              <div className="md:w-10">&nbsp;</div>
              <p className={`${getCommentTextClasses()} mt-1 flex`}>
                {comment.text}
              </p>
            </div>

            <CommentActions
              isLiked={comment.isLiked}
              likesCount={comment.likes}
              onLike={() => onToggleLike(index)}
              onReply={() => onSetActiveReply(index)}
              variant="single"
            />

            {/* Reply Input for Single variant */}
            {activeReplyBox === index && (
              <CommentInput
                user={user}
                onSubmit={(replyText) => onReply(index, replyText, user)}
                placeholder="Write a reply..."
                buttonText="Reply"
                isReply={true}
                variant="single"
                showIcons={false}
                className="mt-3"
              />
            )}

            {/* Replies for Single variant */}
            {replies.length > 0 && (
              <div className={getReplyContainerClasses()}>
                {replies.map((reply, rIdx) => (
                  <div
                    key={reply.id || rIdx}
                    className="flex items-start gap-2  flex-col"
                  >
                    <UserInfo
                      user={reply.user}
                      avatarSize="commentSingle"
                      showDesignation={true}
                      isReply={true}
                      variant="single"
                    />
                    <div className="flex-1">
                      <div className={getReplyBubbleClasses()}>
                        <p className="md:text-xs text-[8px] text-[#949494]">
                          {reply.text}
                        </p>
                      </div>
                      <CommentActions
                        isLiked={reply.isLiked}
                        likesCount={reply.likes}
                        onLike={() => onToggleLike(index, rIdx)}
                        showReply={false}
                        variant="single"
                        className="ml-2"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      ) : (
        <>
          <UserInfo
            user={comment.user}
            timestamp={comment.timestamp}
            avatarSize="comment"
            variant="jobseeker"
          />

          <div className="flex flex-col">
            <p className={`${getCommentTextClasses()} mt-1`}>{comment.text}</p>

            <CommentActions
              isLiked={comment.isLiked}
              likesCount={comment.likes}
              onLike={() => onToggleLike(index)}
              onReply={() => onSetActiveReply(index)}
              variant="jobseeker"
            />

            {/* Reply Input for Jobseeker variant */}
            {activeReplyBox === index && (
              <CommentInput
                user={user}
                onSubmit={(replyText) => onReply(index, replyText, user)}
                placeholder="Write a reply..."
                buttonText="Post"
                isReply={true}
                variant="jobseeker"
                showIcons={false}
              />
            )}

            {/* Replies for Jobseeker variant */}
            {replies.length > 0 && (
              <div className={getReplyContainerClasses()}>
                {replies.map((reply, rIdx) => (
                  <div
                    key={reply.id || rIdx}
                    className="flex items-start gap-2  flex-col"
                  >
                    <UserInfo
                      user={reply.user}
                      avatarSize="reply"
                      showDesignation={false}
                      isReply={true}
                      variant="jobseeker"
                    />
                    <div className="flex-1">
                      <div className={getReplyBubbleClasses()}>
                        <p className="md:text-xs text-[8px] text-[#949494]">
                          {reply.text}
                        </p>
                      </div>
                      <CommentActions
                        isLiked={reply.isLiked}
                        likesCount={reply.likes}
                        onLike={() => onToggleLike(index, rIdx)}
                        showReply={false}
                        variant="jobseeker"
                        className="ml-2"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};
