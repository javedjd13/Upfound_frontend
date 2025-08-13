// molecules/UserInfo.jsx - User Info Component
import { Avatar } from "../atoms/Avatar";

export const UserInfo = ({
  user,
  timestamp,
  avatarSize = "comment",
  showDesignation = true,
  isReply = false,
  onProfileClick,
  variant = "jobseeker", // "jobseeker" or "single"
  className = "",
}) => {
  const formatTime = (time) => {
    if (!time) return "";
    const now = new Date();
    const diff = now - new Date(time);
    const hours = Math.floor(diff / (1000 * 60 * 60));
    return hours > 0 ? `${hours}hr ago` : "Just now";
  };

  // Different text styles for different variants
  const getNameClasses = () => {
    if (variant === "single") {
      return isReply
        ? "text-sm font-semibold font-urbanist text-[#111115]"
        : "font-urbanist font-semibold md:text-[16px] text-[.75rem] leading-[100%] tracking-[0px] text-[#111115] mb-1";
    }
    return isReply
      ? "md:text-xs text-[8px] font-semibold"
      : "md:text-sm text-[9px] font-semibold";
  };

  const getDesignationClasses = () => {
    if (variant === "single") {
      return isReply
        ? "text-xs text-[#949494] font-urbanist"
        : "font-urbanist font-medium md:text-[12px] text-[8px] leading-[100%] tracking-[0px] text-[#949494]";
    }
    return isReply
      ? "md:text-xs text-[8px] text-[#949494]"
      : "md:text-xs text-[7px] text-[#949494]";
  };

  const getTimeClasses = () => {
    if (variant === "single") {
      return "font-urbanist font-semibold md:text-[10px] text-[8px] leading-[100%] tracking-[0px] text-[#949494] mt-1";
    }
    return "md:text-xs text-[.4375rem] text-[#949494] mt-1";
  };

  return (
    <div className="flex justify-between w-full">
    <div className={`flex gap-3 ${className}`}>
      <Avatar
        src={user.avatar || user.user}
        alt={user.name}
        size={avatarSize}
        onClick={onProfileClick}
      />
      <div>
        <h3 className={getNameClasses()}>{user.name}</h3>
        {showDesignation && (
          <p className={getDesignationClasses()}>{user.designation}</p>
        )}
        
      </div>
     
    </div> {timestamp && (
          <p className={getTimeClasses()}>{formatTime(timestamp)}</p>
        )}
    </div>
  );
};
