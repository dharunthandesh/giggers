import React from 'react';

export function BrandMark({ size = 36, rounded = 'rounded-xl', className = '' }) {
  return (
    <div
      style={{ width: size, height: size }}
      className={`bg-[#01133B] ${rounded} flex items-center justify-center shrink-0 shadow-sm ${className}`}
    >
      <svg
        width={size * 0.62}
        height={size * 0.62}
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Hexagon outline */}
        <path
          d="M14 2.5L23.9593 8.25V19.75L14 25.5L4.04071 19.75V8.25L14 2.5Z"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Inner connection curve & green arrow */}
        <path
          d="M16.5 9.5C15.5 8.8 14.3 8.5 13 8.8C10.5 9.4 9 11.7 9.3 14.3C9.6 16.9 11.9 18.8 14.5 18.6C15.6 18.5 16.5 18 17.2 17.3"
          stroke="#FFFFFF"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <circle cx="11" cy="14" r="1.8" fill="#22C55E" />
        <path
          d="M11 14H20.5M20.5 14L17.8 11.3M20.5 14L17.8 16.7"
          stroke="#22C55E"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
