"use client";

import React from "react";

interface CulturalStampProps {
  score: number;
  className?: string;
}

/**
 * Traditional Chinese Square Seal (印章 — Yìnzhāng)
 * stamped on completed reflex drills & summaries.
 */
export const CulturalStamp: React.FC<CulturalStampProps> = ({
  score,
  className = "",
}) => {
  const hanzi =
    score >= 90 ? "绝佳" : score >= 75 ? "优秀" : score >= 55 ? "良好" : "加油";
  const subLabel =
    score >= 90 ? "TUYỆT ĐỈNH" : score >= 75 ? "XUẤT SẮC" : score >= 55 ? "TỐT" : "CỐ LÊN";

  return (
    <div
      className={`cultural-stamp-pop select-none pointer-events-none inline-flex flex-col items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-xl border-[3px] border-[#C41E3A] dark:border-[#F87171] bg-[#C41E3A]/12 dark:bg-red-500/15 shadow-sm ${className}`}
      aria-label={`Yinzhang ${hanzi}`}
    >
      <div className="w-[86%] h-[86%] rounded-lg border border-[#D4AF37] dark:border-[#FBBF24]/70 flex flex-col items-center justify-center leading-none">
        <span className="font-zh text-xl sm:text-2xl font-black text-[#C41E3A] dark:text-[#F87171] tracking-widest leading-none">
          {hanzi}
        </span>
        <span className="text-[7px] font-black tracking-wider text-[#92400E] dark:text-[#FCD34D] mt-1">
          {subLabel}
        </span>
      </div>
    </div>
  );
};
