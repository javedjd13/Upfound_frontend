import React from "react";
import { Ruler } from "lucide-react"; // Optional: use any icon here

const StatCard = ({ label, value, isPrimary }) => {
  return (
    <div
      className={`flex flex-col justify-end relative
        w-[65px] h-[68px] 
        sm:w-[120px] sm:h-[110px] 
        md:w-[140px] md:h-[150px] 
        lg:w-[172px] lg:h-[169px] 
        p-2 sm:p-3 md:p-4 rounded-[4.88px] sm:rounded-xl 
        ${
          isPrimary
            ? "bg-gradient-to-br from-[#F25A29] to-[#F25A298A] text-white"
            : "bg-white text-black shadow-md"
        }`}
    >
      {/* Top-right arrow if not primary */}
      {!isPrimary && (
        <div className="absolute top-1 right-1 sm:top-2 sm:right-2">
          <span className="text-[10px] sm:text-sm font-bold leading-none text-black">
            ↑
          </span>
        </div>
      )}

      {/* Icon top-left */}

      {/* Text content */}
      <div className="flex flex-col gap-[2px] sm:gap-2 mt-auto">
        <p
          className="font-semibold text-[8px] lg:text-[16px]"
          style={{
            fontFamily: "Urbanist, sans-serif",
            lineHeight: "100%",
            color: isPrimary ? "#FFFFFF" : "#000000",
          }}
        >
          {label}
        </p>

        <p
          className="font-semibold text-[14px] lg:text-[48px]"
          style={{
            fontFamily: "Urbanist, sans-serif",
            lineHeight: "100%",
            color: isPrimary ? "#FFFFFF" : "#000000",
          }}
        >
          {value}
        </p>
      </div>
    </div>
  );
};

export default StatCard;
