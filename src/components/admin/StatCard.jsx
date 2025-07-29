import React from 'react';

const StatCard = ({ label, value, isPrimary }) => {
  return (
    <div
      className={`w-[172px] h-[169px] rounded-xl p-4 flex flex-col justify-end relative ${
        isPrimary
          ? 'bg-gradient-to-br from-[#F25A29] to-[#F25A298A] text-white'
          : 'bg-white text-black shadow-md'
      }`}
    >
      {/* Top-right arrow if not primary */}
      {!isPrimary && (
        <div className="absolute top-3 right-3">
          <span className="text-black text-lg font-bold leading-none">↑</span>
        </div>
      )}

      {/* Text container to avoid overlap */}
      <div className="flex flex-col gap-2">
        <p
          className={`font-semibold`}
          style={{
            fontFamily: 'Urbanist, sans-serif',
            fontSize: '16px',
            lineHeight: '100%',
            color: isPrimary ? '#FFFFFF' : '#000000', // gray-500
          }}
        >
          {label}
        </p>

        <p
          className="font-semibold"
          style={{
            fontFamily: 'Urbanist, sans-serif',
            fontSize: '48px',
            lineHeight: '100%',
            color: isPrimary ? '#FFFFFF' : '#000000',
          }}
        >
          {value}
        </p>
      </div>
    </div>
  );
};

export default StatCard;
