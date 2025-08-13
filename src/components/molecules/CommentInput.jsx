// molecules/CommentInput.jsx - Enhanced Comment Input with Icons
import React, { useState } from 'react';
import { Avatar } from '../atoms/Avatar';
import { PostButton } from '../atoms/PostButton';
import { IconButton } from '../atoms/IconButton';
import { Input } from '../atoms/Input';
import emojiIcon from '../../assets/emoji.svg';
import photoIcon from '../../assets/bw photo.svg';

export const CommentInput = ({ 
  user, 
  onSubmit, 
  placeholder = "Drop your comment",
  buttonText = "Post",
  isReply = false,
  variant = "jobseeker", // "jobseeker" or "single"
  showIcons = true,
  className = "" 
}) => {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = () => {
    if (inputValue.trim()) {
      onSubmit(inputValue);
      setInputValue('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  const getAvatarSize = () => {
    if (variant === "single") {
      return isReply ? "commentSingle" : "profileSingle";
    }
    return isReply ? "reply" : "comment";
  };

  const getContainerClasses = () => {
    const base = "flex items-center gap-3 w-full";
    if (variant === "single") {
      return `${base} mt-4`;
    }
    return isReply ? `${base} mt-2 ml-2` : `${base} mt-4`;
  };

  const getInputContainerClasses = () => {
    if (variant === "single") {
      return "flex-1 bg-[#F9F9F9] border border-[#949494] rounded-full md:px-4 px-2 md:py-2 py-1 flex items-center";
    }
    return "flex-1 bg-[#F9F9F9] border border-gray-300 rounded-full px-4 py-2 flex items-center";
  };

  const buttonSize = variant === "single" ? "comment" : "reply";

  return (
    <div className={`${getContainerClasses()} ${className}`}>
      <Avatar 
        src={user.avatar || user.user} 
        alt={user.name} 
        size={getAvatarSize()} 
      />
      
      <div className={getInputContainerClasses()}>
        <Input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={placeholder}
          size={isReply ? "reply" : "comment"}
        />

        {/* Post Button */}
        <PostButton
          onClick={handleSubmit}
          size={buttonSize}
          disabled={!inputValue.trim()}
        >
          {buttonText}
        </PostButton>

        {/* Icons - Only show for main comments, not replies */}
        {showIcons && !isReply && (
          <>
            <IconButton
              icon={emojiIcon}
              alt="emoji"
              onClick={() => console.log('Emoji clicked')}
              className="md:text-xl text-[.625rem] text-[#5B5B5B]"
            />
            <IconButton
              icon={photoIcon}
              alt="photo"
              onClick={() => console.log('Photo clicked')}
              className="md:text-xl text-[.625rem] text-[#5B5B5B]"
            />
          </>
        )}
      </div>
    </div>
  );
};