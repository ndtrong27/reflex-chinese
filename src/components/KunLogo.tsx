"use client";

import React, { useId } from "react";

interface KunLogoProps {
  size?: "sm" | "md" | "lg";
  showWordmark?: boolean;
  showBadge?: boolean;
  badgeText?: string;
  subtitle?: string;
  className?: string;
}

const SIZE_MAP = {
  sm: { box: "w-8 h-8 rounded-xl", svg: 32, text: "text-base", badge: "text-[9px] px-1.5 py-0.5" },
  md: { box: "w-10 h-10 rounded-xl", svg: 40, text: "text-lg", badge: "text-[10px] px-2 py-0.5" },
  lg: { box: "w-12 h-12 rounded-2xl", svg: 48, text: "text-xl", badge: "text-[11px] px-2 py-0.5" },
};

export const KunLogoMark: React.FC<{ size?: number; className?: string }> = ({
  size = 40,
  className = "",
}) => {
  const uid = useId().replace(/:/g, "");
  const bgId = `korean-cobalt-bg-${uid}`;
  const boltId = `korean-bolt-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={bgId} x1="6" y1="4" x2="42" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EF4444" />
          <stop offset="100%" stopColor="#B91C1C" />
        </linearGradient>
        <linearGradient id={boltId} x1="18" y1="11" x2="31" y2="35" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#FEF08A" />
        </linearGradient>
      </defs>

      {/* Gamified Seoul Blue Speech Bubble */}
      <path
        d="M24 4C12.954 4 4 12.1 4 22.1C4 26.8 6 31.1 9.3 34.3L7.2 42.3C7 43.1 7.8 43.8 8.6 43.4L16.4 39.7C18.8 40.4 21.3 40.8 24 40.8C35.046 40.8 44 32.7 44 22.7C44 12.1 35.046 4 24 4Z"
        fill={`url(#${bgId})`}
      />

      <path
        d="M24 5.5C13.8 5.5 5.5 12.9 5.5 22.1C5.5 26.5 7.4 30.5 10.6 33.4L11.2 34L9.7 39.8L15.8 36.9L16.5 37.1C18.9 37.8 21.4 38.2 24 38.2C34.2 38.2 42.5 31.1 42.5 22.1C42.5 12.9 34.2 5.5 24 5.5Z"
        stroke="rgba(255, 255, 255, 0.28)"
        strokeWidth="1.5"
      />

      <path
        d="M26.8 11.2L16.4 24.4H23.2L21.1 33.8L31.6 20.4H24.7L26.8 11.2Z"
        fill={`url(#${boltId})`}
      />
    </svg>
  );
};

export const KunLogo: React.FC<KunLogoProps> = ({
  size = "md",
  showWordmark = true,
  showBadge = false,
  badgeText = "HSK",
  subtitle,
  className = "",
}) => {
  const cfg = SIZE_MAP[size];

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <div
        className={`${cfg.box} shrink-0 flex items-center justify-center drop-shadow-[0_3px_0_rgba(29,78,216,0.35)] transition-transform duration-200 group-hover:scale-[1.04]`}
      >
        <KunLogoMark size={cfg.svg} className="w-full h-full" />
      </div>

      {showWordmark && (
        <div className="leading-tight">
          <div className="flex items-center gap-1.5">
            <span
              className={`font-extrabold ${cfg.text} tracking-tight text-[#171923] dark:text-[#F8FAFC]`}
            >
              Reflex<span className="text-[#DC2626] dark:text-[#60A5FA]">Chinese</span>
            </span>
            {showBadge && (
              <span
                className={`${cfg.badge} font-extrabold uppercase tracking-wider rounded-full bg-[#DBEAFE] dark:bg-blue-500/20 text-[#B91C1C] dark:text-[#93C5FD] border border-[#93C5FD] dark:border-blue-400/35`}
              >
                {badgeText}
              </span>
            )}
          </div>
          {subtitle && (
            <p className="text-[11px] text-[#525D73] dark:text-[#94A3B8] hidden sm:block font-semibold">
              {subtitle}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
