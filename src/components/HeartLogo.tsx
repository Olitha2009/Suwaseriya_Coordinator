import React from "react";

type HeartLogoProps = {
  size?: number;
  className?: string;
};

export default function HeartLogo({ size = 32, className }: HeartLogoProps) {
  const width = size;
  const height = size;
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Heart logo"
    >
      <defs>
        <filter id="softShadow" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="hsl(215 27% 16% / 0.18)" />
        </filter>
        <linearGradient id="heartGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="hsl(0 100% 70%)" />
          <stop offset="100%" stopColor="hsl(10 90% 60%)" />
        </linearGradient>
      </defs>
      <g filter="url(#softShadow)">
        <path
          d="M32 54c-1.2 0-2.4-.4-3.3-1.1C18.5 44.9 8 36.9 8 26.2 8 18.6 13.9 13 21 13c3.8 0 7.2 1.6 9.5 4.3C33 14.6 36.2 13 40 13c7.1 0 13 5.6 13 13.2 0 10.7-10.5 18.7-20.7 26.7-.9.7-2.1 1.1-3.3 1.1Z"
          fill="url(#heartGradient)"
          className="animate-calm-breathe"
        />
        <path
          d="M21 24c1.8-1.4 4.4-1.2 6 .5l3 3.2 3.2-3.2c1.6-1.6 4.2-1.8 6-.5 1.9 1.5 2.1 4.3.5 6.1L32 43 20.5 30.1c-1.6-1.8-1.4-4.6.5-6.1Z"
          fill="hsl(0 0% 100% / 0.35)"
        />
      </g>
    </svg>
  );
}


