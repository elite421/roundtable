"use client";

interface LogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
}

export function RtrwEmblem({ size = 42, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="44" height="44" rx="4" fill="#185233" />
      {/* Stylized wheat ears */}
      <g transform="translate(1, -0.5)">
        {/* Central stem */}
        <path
          d="M10 27C13 22 17 17 26 8"
          stroke="#FFFFFF"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.95"
        />
        {/* Wheat kernels */}
        <path d="M19 8C19 5.5 21.5 4 23.5 4C23.5 6.5 21 8 19 8Z" fill="#FFFFFF" />
        <path d="M25 10C25 7.5 27.5 6 29.5 6C29.5 8.5 27 10 25 10Z" fill="#FFFFFF" />
        <path d="M15 13C15 10.5 17.5 9 19.5 9C19.5 11.5 17 13 15 13Z" fill="#FFFFFF" />
        <path d="M21 15C21 12.5 23.5 11 25.5 11C25.5 13.5 23 15 21 15Z" fill="#FFFFFF" />
        <path d="M11 18C11 15.5 13.5 14 15.5 14C15.5 16.5 13 18 11 18Z" fill="#FFFFFF" />
        <path d="M17 20C17 17.5 19.5 16 21.5 16C21.5 18.5 19 20 17 20Z" fill="#FFFFFF" />
        {/* Whiskers / awns */}
        <line x1="23.5" y1="4" x2="27" y2="1.5" stroke="#FFFFFF" strokeWidth="0.8" strokeLinecap="round" />
        <line x1="29.5" y1="6" x2="33" y2="3.5" stroke="#FFFFFF" strokeWidth="0.8" strokeLinecap="round" />
      </g>
      {/* R'TRW Text */}
      <text
        x="22"
        y="32.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="6.2"
        fontFamily="var(--font-inter), system-ui, sans-serif"
        fontWeight="800"
        letterSpacing="0.08em"
      >
        R&apos;TRW
      </text>
      {/* Underline */}
      <line x1="9" y1="36" x2="35" y2="36" stroke="#FFFFFF" strokeWidth="0.8" strokeLinecap="round" />
    </svg>
  );
}

export default function Logo({ size = 42, showText = true, className = "" }: LogoProps) {
  return (
    <div className={`site-logo ${className}`}>
      <RtrwEmblem size={size} className="site-logo-icon" />
      {showText && (
        <div className="site-logo-text">
          <span className="site-logo-brand">R&apos;TRW</span>
          <span className="site-logo-sub">FOUNDATION</span>
        </div>
      )}
    </div>
  );
}
