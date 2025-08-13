// / atoms/Input.jsx - Input Component  
import React from 'react';

export const Input = ({ 
  placeholder, 
  value, 
  onChange, 
  onKeyPress,
  className = "",
  size = "comment",
  ...props 
}) => {
  const sizeClasses = {
    comment: "font-urbanist md:text-sm text-[10px]",
    reply: "md:text-xs text-[8px]"
  };

  return (
    <input
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      onKeyPress={onKeyPress}
      className={`
        flex-1 bg-transparent outline-none 
        ${sizeClasses[size]} 
        ${className}
      `}
      {...props}
    />
  );
};