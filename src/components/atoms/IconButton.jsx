export const IconButton = ({ 
  icon, 
  alt, 
  onClick, 
  size = "comment",
  className = "" 
}) => {
  const sizeClasses = {
    comment: "md:h-6 md:w-6 h-4 w-4",
    action: "md:h-6 md:w-6 h-2.5 w-2.5"
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-1 ${className}`}
    >
      <img 
        src={icon} 
        alt={alt} 
        className={sizeClasses[size]} 
      />
    </button>
  );
};