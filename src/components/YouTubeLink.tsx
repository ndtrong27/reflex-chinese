"use client";

import React from "react";
import { YOUTUBE_CHANNEL_URL, YOUTUBE_CHANNEL_NAME } from "@/lib/socialLinks";
import { useLanguage } from "@/context/LanguageContext";

type YouTubeLinkVariant = "footer-pill" | "footer-inline" | "cta-button" | "summary-card";

interface YouTubeLinkProps {
  variant?: YouTubeLinkVariant;
  placement: string;
  className?: string;
}

const YouTubeIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
  </svg>
);

export const YouTubeLink: React.FC<YouTubeLinkProps> = ({
  variant = "footer-pill",
  placement,
  className = "",
}) => {
  const { language } = useLanguage();

  if (!YOUTUBE_CHANNEL_URL) return null;

  const shortLabel = "YouTube";
  const ctaLabel =
    language === "vi"
      ? "Xem video luyện tập trên YouTube"
      : language === "ko"
      ? "YouTube에서 영상 학습하기"
      : language === "ja"
      ? "YouTubeで動画練習を見る"
      : "Watch practice videos on YouTube";

  const summaryTitle =
    language === "vi"
      ? `Luyện thêm mỗi ngày trên kênh ${YOUTUBE_CHANNEL_NAME}`
      : language === "ko"
      ? `${YOUTUBE_CHANNEL_NAME} YouTube에서 매일 연습하기`
      : language === "ja"
      ? `${YOUTUBE_CHANNEL_NAME} YouTubeで毎日練習`
      : `Practice daily on ${YOUTUBE_CHANNEL_NAME} YouTube`;

  const summaryAction =
    language === "vi"
      ? "Mở kênh"
      : language === "ko"
      ? "채널 열기"
      : language === "ja"
      ? "チャンネルへ"
      : "Visit channel";

  const handleClick = () => {
    try {
      const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
      if (typeof gtag === "function") {
        gtag("event", "youtube_click", {
          placement,
          channel_name: YOUTUBE_CHANNEL_NAME,
          link_url: YOUTUBE_CHANNEL_URL,
        });
      }
    } catch {
      // Ignore analytics errors
    }
  };

  if (variant === "footer-inline") {
    return (
      <a
        href={YOUTUBE_CHANNEL_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        aria-label={`${YOUTUBE_CHANNEL_NAME} YouTube`}
        className={`inline-flex items-center gap-1.5 font-bold text-[#DC2626] dark:text-[#F87171] hover:underline ${className}`}
      >
        <YouTubeIcon className="w-3.5 h-3.5 shrink-0" />
        <span>{shortLabel}</span>
      </a>
    );
  }

  if (variant === "cta-button") {
    return (
      <a
        href={YOUTUBE_CHANNEL_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className={`inline-flex items-center gap-2 px-4 py-3 rounded-xl font-extrabold text-xs sm:text-sm bg-[#DC2626]/90 hover:bg-[#DC2626] border border-red-300/40 text-white transition-colors ${className}`}
      >
        <YouTubeIcon className="w-4 h-4 shrink-0" />
        <span>{ctaLabel}</span>
      </a>
    );
  }

  if (variant === "summary-card") {
    return (
      <div
        className={`mt-6 p-4 rounded-2xl bg-[#FEF2F2] dark:bg-red-500/10 border-2 border-[#FECACA] dark:border-red-400/30 flex flex-col sm:flex-row items-center justify-between gap-3 ${className}`}
      >
        <div className="flex items-center gap-3 text-left">
          <div className="w-9 h-9 rounded-xl bg-[#DC2626] text-white flex items-center justify-center shrink-0">
            <YouTubeIcon className="w-4 h-4" />
          </div>
          <span className="text-xs sm:text-sm font-bold text-[#7F1D1D] dark:text-[#FCA5A5]">
            {summaryTitle}
          </span>
        </div>
        <a
          href={YOUTUBE_CHANNEL_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleClick}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-extrabold transition-colors shrink-0"
        >
          <YouTubeIcon className="w-3.5 h-3.5 shrink-0" />
          <span>{summaryAction}</span>
        </a>
      </div>
    );
  }

  return (
    <a
      href={YOUTUBE_CHANNEL_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      aria-label={`${YOUTUBE_CHANNEL_NAME} YouTube`}
      className={`group inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#FEF2F2] dark:bg-red-500/15 hover:bg-[#FEE2E2] dark:hover:bg-red-500/25 border-2 border-[#FECACA] dark:border-red-400/40 border-b-[3px] border-b-[#F87171] dark:border-b-red-500/60 active:translate-y-[1px] text-[#B91C1C] dark:text-[#FCA5A5] font-extrabold text-xs sm:text-[13px] shadow-xs transition-all ${className}`}
    >
      <YouTubeIcon className="w-3.5 h-3.5 text-[#DC2626] dark:text-[#F87171] shrink-0" />
      <span>{shortLabel}</span>
    </a>
  );
};
