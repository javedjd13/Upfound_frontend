// // molecules/CommentActions.jsx - Comment Actions
// import React from 'react';

// export const CommentActions = ({ 
//   isLiked, 
//   likesCount, 
//   onLike, 
//   onReply,
//   showReply = true,
//   variant = "jobseeker",
//   className = "" 
// }) => {
//   const getActionClasses = () => {
//     if (variant === "single") {
//       return "flex gap-4 mt-2 text-sm font-urbanist";
//     }
//     return "flex gap-3 mt-1 text-[7px] md:text-xs";
//   };

//   const getLikeClasses = () => {
//     if (variant === "single") {
//       return isLiked ? "text-[#FA003F]" : "text-[#FA003F]";
//     }
//     return isLiked ? "text-[#FA003F]" : "text-[#949494]";
//   };

//   const getReplyClasses = () => {
//     return variant === "single" ? "text-[#949494]" : "text-[#949494]";
//   };

//   return (
//     <>
  
//     <div className={`${getActionClasses()} ${className}`}>
//         <div>&nbsp;</div>
//       <button 
//         onClick={onLike}
//         className={getLikeClasses()}
//       >
//         Like {likesCount > 0 && `(${likesCount})`}
//       </button>
//       {showReply && (
//         <button 
//           onClick={onReply}
//           className={getReplyClasses()}
//         >
//           Reply
//         </button>
//       )}
//     </div>
//     </>
//   );
// };

// molecules/CommentActions.jsx - Comment Actions (No changes needed)
import React from 'react';

export const CommentActions = ({ 
  isLiked, 
  likesCount, 
  onLike, 
  onReply,
  showReply = true,
  variant = "jobseeker",
  className = "" 
}) => {
  const getActionClasses = () => {
    if (variant === "single") {
      return "flex gap-4 mt-2 text-sm font-urbanist";
    }
    return "flex gap-3 mt-1 text-[7px] md:text-xs";
  };

  const getLikeClasses = () => {
    if (variant === "single") {
      return isLiked ? "text-[#FA003F]" : "text-[#FA003F]";
    }
    return isLiked ? "text-[#FA003F]" : "text-[#949494]";
  };

  const getReplyClasses = () => {
    return variant === "single" ? "text-[#949494]" : "text-[#949494]";
  };

  return (
    <div className={`${getActionClasses()} ${className}`}>
      <div>&nbsp;</div>
      <button 
        onClick={onLike}
        className={getLikeClasses()}
      >
        Like {likesCount > 0 && `(${likesCount})`}
      </button>
      {showReply && onReply && (
        <button 
          onClick={onReply}
          className={getReplyClasses()}
        >
          Reply
        </button>
      )}
    </div>
  );
};
