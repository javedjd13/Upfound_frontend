// // hooks/useComments.js - Custom Hook for Comments Logic
// import { useState, useCallback } from 'react';

// export const useComments = (initialComments = []) => {
//   const [comments, setComments] = useState(initialComments);
//   const [replies, setReplies] = useState({});
//   const [activeReplyBox, setActiveReplyBox] = useState(null);

//   const addComment = useCallback((commentText, user) => {
//     if (!commentText?.trim()) return;
    
//     const newComment = {
//       id: Date.now(),
//       text: commentText,
//       user,
//       timestamp: new Date(),
//       likes: 0,
//       isLiked: false
//     };
    
//     setComments(prev => [...prev, newComment]);
//   }, []);

//   const addReply = useCallback((commentIndex, replyText, user) => {
//     if (!replyText?.trim()) return;
    
//     const newReply = {
//       id: Date.now(),
//       text: replyText,
//       user,
//       timestamp: new Date(),
//       likes: 0,
//       isLiked: false
//     };
    
//     setReplies(prev => ({
//       ...prev,
//       [commentIndex]: [...(prev[commentIndex] || []), newReply]
//     }));
    
//     setActiveReplyBox(null);
//   }, []);

//   const toggleLike = useCallback((commentIndex, replyIndex = null) => {
//     if (replyIndex !== null) {
//       setReplies(prev => ({
//         ...prev,
//         [commentIndex]: prev[commentIndex]?.map((reply, idx) => 
//           idx === replyIndex 
//             ? { 
//                 ...reply, 
//                 isLiked: !reply.isLiked,
//                 likes: reply.isLiked ? reply.likes - 1 : reply.likes + 1
//               }
//             : reply
//         ) || []
//       }));
//     } else {
//       setComments(prev => prev.map((comment, idx) => 
//         idx === commentIndex 
//           ? { 
//               ...comment, 
//               isLiked: !comment.isLiked,
//               likes: comment.isLiked ? comment.likes - 1 : comment.likes + 1
//             }
//           : comment
//       ));
//     }
//   }, []);

//   const setActiveReply = useCallback((index) => {
//     setActiveReplyBox(prev => prev === index ? null : index);
//   }, []);

//   return {
//     comments,
//     replies,
//     activeReplyBox,
//     addComment,
//     addReply,
//     toggleLike,
//     setActiveReply
//   };
// };

// hooks/useComments.js
import { useState, useCallback } from 'react';

export const useComments = (initialComments = []) => {
  const [comments, setComments] = useState(initialComments || []);
  const [activeReplyBox, setActiveReplyBox] = useState(null);

  // Recursive function to find and update comment by ID
  const findAndUpdateComment = useCallback((commentsList, commentId, updater) => {
    return commentsList.map(comment => {
      if (comment.id === commentId) {
        return updater(comment);
      }
      if (comment.replies && comment.replies.length > 0) {
        return {
          ...comment,
          replies: findAndUpdateComment(comment.replies, commentId, updater)
        };
      }
      return comment;
    });
  }, []);

  // Add new main comment
  const addComment = useCallback((commentText, user) => {
    if (!commentText?.trim() || !user) return;

    const newComment = {
      id: `comment_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      text: commentText.trim(),
      user: user,
      timestamp: new Date().toISOString(),
      likes: 0,
      isLiked: false,
      replies: []
    };

    setComments(prev => [newComment, ...prev]);
  }, []);

  // Add reply to specific comment (supports nested replies)
  const addReply = useCallback((parentCommentId, replyText, user) => {
    if (!replyText?.trim() || !user || !parentCommentId) return;

    const newReply = {
      id: `reply_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      text: replyText.trim(),
      user: user,
      timestamp: new Date().toISOString(),
      likes: 0,
      isLiked: false,
      replies: []
    };

    setComments(prevComments => 
      findAndUpdateComment(prevComments, parentCommentId, (comment) => ({
        ...comment,
        replies: [...(comment.replies || []), newReply]
      }))
    );

    // Close reply input after adding reply
    setActiveReplyBox(null);
  }, [findAndUpdateComment]);

  // Toggle like for any comment or reply
  const toggleLike = useCallback((commentId) => {
    setComments(prevComments => 
      findAndUpdateComment(prevComments, commentId, (comment) => ({
        ...comment,
        isLiked: !comment.isLiked,
        likes: comment.isLiked ? Math.max(0, comment.likes - 1) : comment.likes + 1
      }))
    );
  }, [findAndUpdateComment]);

  // Set active reply box
  const setActiveReply = useCallback((commentId) => {
    setActiveReplyBox(activeReplyBox === commentId ? null : commentId);
  }, [activeReplyBox]);

  return {
    comments,
    activeReplyBox,
    addComment,
    addReply,
    toggleLike,
    setActiveReply,
    setComments
  };
};
