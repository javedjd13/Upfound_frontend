// hooks/useComments.js - Custom Hook for Comments Logic
import { useState, useCallback } from 'react';

export const useComments = (initialComments = []) => {
  const [comments, setComments] = useState(initialComments);
  const [replies, setReplies] = useState({});
  const [activeReplyBox, setActiveReplyBox] = useState(null);

  const addComment = useCallback((commentText, user) => {
    if (!commentText?.trim()) return;
    
    const newComment = {
      id: Date.now(),
      text: commentText,
      user,
      timestamp: new Date(),
      likes: 0,
      isLiked: false
    };
    
    setComments(prev => [...prev, newComment]);
  }, []);

  const addReply = useCallback((commentIndex, replyText, user) => {
    if (!replyText?.trim()) return;
    
    const newReply = {
      id: Date.now(),
      text: replyText,
      user,
      timestamp: new Date(),
      likes: 0,
      isLiked: false
    };
    
    setReplies(prev => ({
      ...prev,
      [commentIndex]: [...(prev[commentIndex] || []), newReply]
    }));
    
    setActiveReplyBox(null);
  }, []);

  const toggleLike = useCallback((commentIndex, replyIndex = null) => {
    if (replyIndex !== null) {
      setReplies(prev => ({
        ...prev,
        [commentIndex]: prev[commentIndex]?.map((reply, idx) => 
          idx === replyIndex 
            ? { 
                ...reply, 
                isLiked: !reply.isLiked,
                likes: reply.isLiked ? reply.likes - 1 : reply.likes + 1
              }
            : reply
        ) || []
      }));
    } else {
      setComments(prev => prev.map((comment, idx) => 
        idx === commentIndex 
          ? { 
              ...comment, 
              isLiked: !comment.isLiked,
              likes: comment.isLiked ? comment.likes - 1 : comment.likes + 1
            }
          : comment
      ));
    }
  }, []);

  const setActiveReply = useCallback((index) => {
    setActiveReplyBox(prev => prev === index ? null : index);
  }, []);

  return {
    comments,
    replies,
    activeReplyBox,
    addComment,
    addReply,
    toggleLike,
    setActiveReply
  };
};