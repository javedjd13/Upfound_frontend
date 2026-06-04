// // organisms/CommentSection.jsx - Main Comment Section
// import React from "react";
// import { useComments } from "../../hooks/useComments";
// import { CommentInput } from "../molecules/CommentInput";
// import { Comment } from "./Comment";

// export const CommentSection = ({
//   initialComments = [],
//   currentUser,
//   showInput = true,
//   variant = "jobseeker", // "jobseeker" or "single"
//   onProfileClick,
//   className = "",
// }) => {
//   const {
//     comments,
//     replies,
//     activeReplyBox,
//     addComment,
//     addReply,
//     toggleLike,
//     setActiveReply,
//   } = useComments(initialComments);

//   const getContainerClasses = () => {
//     if (variant === "single") {
//       return "space-y-4";
//     }
//     return "space-y-3";
//   };

//   return (
//     <div className={`${getContainerClasses()} ${className}`}>
//       {/* Comment Input */}
//       {showInput && (
//         <CommentInput
//           user={currentUser}
//           onSubmit={(commentText) => addComment(commentText, currentUser)}
//           placeholder="Drop your comment"
//           variant={variant}
//           showIcons={true}
//         />
//       )}

//       {/* Comments List */}
//       {comments.length > 0 && (
//         <div className={getContainerClasses()}>
//           {comments.map((comment, index) => (
//             <Comment
//               key={comment.id || index}
//               comment={comment}
//               index={index}
//               user={currentUser}
//               replies={replies[index] || []}
//               activeReplyBox={activeReplyBox}
//               onReply={addReply}
//               onToggleLike={toggleLike}
//               onSetActiveReply={setActiveReply}
//               variant={variant}
//               onProfileClick={onProfileClick}
//             />
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// organisms/CommentSection.jsx - Updated with Nested Support
import React from "react";
import { useComments } from "../../hooks/useComments";
import { CommentInput } from "../molecules/CommentInput";
import { Comment } from "./Comment";

export const CommentSection = ({
  initialComments = [],
  currentUser,
  showInput = true,
  variant = "jobseeker", // "jobseeker" or "single"
  onProfileClick,
  className = "",
}) => {
  const {
    comments,
    activeReplyBox,
    addComment,
    addReply,
    toggleLike,
    setActiveReply,
  } = useComments(initialComments);

  const getContainerClasses = () => {
    if (variant === "single") {
      return "space-y-4";
    }
    return "space-y-3";
  };

  // Safety check for currentUser
  if (!currentUser) {
    return (
      <div className="text-center py-4 text-gray-500">
        <p>Please log in to view comments</p>
      </div>
    );
  }

  return (
    <div className={`${getContainerClasses()} ${className}`}>
      {/* Comment Input */}
      {showInput && (
        <CommentInput
          user={currentUser}
          onSubmit={(commentText) => addComment(commentText, currentUser)}
          placeholder="Drop your comment"
          variant={variant}
          showIcons={true}
        />
      )}

      {/* Comments List */}
      {comments.length > 0 ? (
        <div className={getContainerClasses()}>
          {comments.map((comment) => (
            <Comment
              key={comment.id}
              comment={comment}
              user={currentUser}
              activeReplyBox={activeReplyBox}
              onReply={addReply}
              onToggleLike={toggleLike}
              onSetActiveReply={setActiveReply}
              variant={variant}
              onProfileClick={onProfileClick}
              depth={0} // Start with depth 0 for main comments
              maxDepth={5} // Maximum nesting level
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-8 text-gray-500">
          <p className="text-sm">No comments yet. Be the first to comment!</p>
        </div>
      )}
    </div>
  );
};
