// atoms/Button.js - Atomic Component
import React from 'react';

export const Button = ({
    children,
    variant = "primary",
    size = "comment",
    onClick,
    disabled = false,
    className = "",
    ...props
}) => {
    const baseClasses = "font-semibold rounded-full transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
        primary: "text-white bg-[#F25A29] hover:bg-[#e14a20]",
        secondary: "bg-gray-100 text-gray-700 hover:bg-gray-200",
        ghost: "text-[#949494] ",
        like: "text-[#FA003F] hover:text-[#d8002e]"
    };

    const sizes = {
        post: "md:text-sm text-[8px] px-3 py-1.5", // Main post button
        comment: "text-[7px] md:text-xs", // Comment action buttons  
        reply: "md:text-xs text-[.5rem] px-3 py-1" // Reply button
    };

    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};