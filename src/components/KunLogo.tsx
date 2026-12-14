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
  sm: { box: "w-8 h-8 rounded-lg", svg: 32, text: "text-base", badge: "text-[9px] px-1.5 py-0.5" },
  md: { box: "w-10 h-10 rounded-xl", svg: 40, text: "text-lg", badge: "text-[10px] px-2 py-0.5" },
  lg: { box: "w-12 h-12 rounded-xl", svg: 48, text: "text-xl", badge: "text-[11px] px-2 py-0.5" },
};

export const KunLogoMark: React.FC<{ size?: number; className?: string }> = ({
  size = 40,
  className = "",
}) => {
  const uid = useId().replace(/:/g, "");
  const sealId = `chinese-seal-bg-${uid}`;
  const goldId = `chinese-seal-gold-${uid}`;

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
        <linearGradient id={sealId} x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#DC2626" />
          <stop offset="100%" stopColor="#991B1B" />
        </linearGradient>
        <linearGradient id={goldId} x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      {/* Traditional Chinese Square Seal (印章) with Imperial Gold Double Frame */}
      <rect x="3" y="3" width="42" height="42" rx="9" fill={`url(#${sealId})`} stroke={`url(#${goldId})`} strokeWidth="2.4" />
      <rect x="7.5" y="7.5" width="33" height="33" rx="5" stroke="rgba(254, 240, 138, 0.55)" strokeWidth="1.2" />

      {/* Crisp Golden-White Reflex Bolt */}
      <path
        d="M27.2 11.5L16.8 24.8H23.4L21.2 36.2L31.6 22.8H25L27.2 11.5Z"
        fill="#FFFDF5"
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
        className={`${cfg.box} shrink-0 flex items-center justify-center drop-shadow-[0_3px_0_rgba(153,27,27,0.4)] transition-transform duration-200 group-hover:scale-[1.05]`}
      >
        <KunLogoMark size={cfg.svg} className="w-full h-full" />
      </div>

      {showWordmark && (
        <div className="leading-tight">
          <div className="flex items-center gap-1.5">
            <span
              className={`font-extrabold ${cfg.text} tracking-tight text-[#1C1412] dark:text-[#FAF5EF]`}
            >
              Reflex<span className="text-[#C41E3A] dark:text-[#F87171]">Chinese</span>
            </span>
            {showBadge && (
              <span
                className={`${cfg.badge} font-extrabold uppercase tracking-wider rounded-md bg-[#FEE2E2] dark:bg-red-500/20 text-[#991B1B] dark:text-[#FCA5A5] border border-[#D4AF37]/60`}
              >
                {badgeText}
              </span>
            )}
          </div>
          {subtitle && (
            <p className="text-[11px] text-[#615049] dark:text-[#B5A39C] hidden sm:block font-semibold">
              {subtitle}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
