import React from 'react';

const Logo = ({ className = "w-10 h-10" }) => {
  return (
    <svg 
      className={className} 
      viewBox="0 0 100 100" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Human brain side (left half) - organic shape */}
      <path
        d="M50 10 
           C 35 10, 20 20, 20 35
           C 20 45, 25 55, 30 65
           C 35 75, 40 85, 50 90
           Z"
        fill="#00205B"
        stroke="#f8fafc"
        strokeWidth="1"
      />
      
      {/* AI/Machine side (right half) - geometric semicircle */}
      <path
        d="M50 10
           C 65 10, 80 20, 80 35
           C 80 50, 80 65, 80 80
           C 80 85, 75 90, 50 90
           Z"
        fill="#ef4444"
        stroke="#f8fafc"
        strokeWidth="1"
      />
      
      {/* Circuit lines on AI side */}
      <g stroke="#f8fafc" strokeWidth="1" fill="none">
        {/* Horizontal circuit lines */}
        <line x1="55" y1="25" x2="75" y2="25" />
        <line x1="55" y1="35" x2="70" y2="35" />
        <line x1="55" y1="45" x2="75" y2="45" />
        <line x1="55" y1="55" x2="65" y2="55" />
        <line x1="55" y1="65" x2="70" y2="65" />
        
        {/* Circuit nodes */}
        <circle cx="60" cy="25" r="1.5" fill="#f8fafc" />
        <circle cx="70" cy="25" r="1.5" fill="#f8fafc" />
        <circle cx="65" cy="35" r="1.5" fill="#f8fafc" />
        <circle cx="60" cy="45" r="1.5" fill="#f8fafc" />
        <circle cx="70" cy="45" r="1.5" fill="#f8fafc" />
        <circle cx="60" cy="55" r="1.5" fill="#f8fafc" />
        <circle cx="65" cy="65" r="1.5" fill="#f8fafc" />
        
        {/* Connecting vertical lines */}
        <line x1="60" y1="25" x2="60" y2="55" />
        <line x1="70" y1="25" x2="70" y2="45" />
        <line x1="65" y1="35" x2="65" y2="65" />
      </g>
      
      {/* Organic patterns on human side */}
      <g stroke="#f8fafc" strokeWidth="0.8" fill="none" opacity="0.7">
        <path d="M25 25 Q 35 30, 30 40 Q 25 35, 25 25" />
        <path d="M35 40 Q 45 45, 40 55 Q 35 50, 35 40" />
        <path d="M25 50 Q 35 55, 30 65 Q 25 60, 25 50" />
        <path d="M30 70 Q 40 75, 35 80 Q 30 75, 30 70" />
      </g>
    </svg>
  );
};

export default Logo;
