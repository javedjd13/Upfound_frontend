import profileLogo from "../../assets/profilelogoo.jpg";

export const Avatar = ({
  src,
  alt = "User Avatar",
  size = "md",
  className = "",
}) => {
  const sizeClasses = {
    xs: "w-6 h-6",
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-12 h-12",
    xl: "w-16 h-16",
  };

  return (
    <img
      src={profileLogo || src}
      alt={alt}
      className={`rounded-full object-cover ${sizeClasses.md} ${className}`}
    />
  );
};
