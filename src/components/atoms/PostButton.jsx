// atoms/PostButton.jsx - Post Button with Arrow
import { BiRightArrowAlt } from "react-icons/bi";

export const PostButton = ({ 
  onClick, 
  disabled = false, 
  size = "comment",
  children = "Post",
  className = "" 
}) => {
  const sizeClasses = {
    comment: "md:text-[.875rem] text-[.625rem]", // SinglePost style
    reply: "md:text-xs text-[.5rem]" // JobseekerPost style
  };

  const arrowSizes = {
    comment: "md:text-sm text-[.625rem]",
    reply: "md:text-xs text-[.4rem]"
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        flex items-center bg-[#F25A29] text-white px-1 mr-1 py-1 rounded-full 
        border-[0.2px] border-[#949494] font-semibold leading-[100%] 
        tracking-normal font-urbanist transition-colors duration-200
        disabled:opacity-50 disabled:cursor-not-allowed
        ${sizeClasses[size]} ${className}
      `}
    >
      {children} 
      <BiRightArrowAlt className={`ml-1 ${arrowSizes[size]}`} />
    </button>
  );
};