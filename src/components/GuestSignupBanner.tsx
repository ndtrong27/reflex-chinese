"use client";

import React, { useSyncExternalStore } from "react";
import { CloudUpload, X } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";

const DISMISS_KEY = "reflex_zh_signin_banner_dismissed";
const DISMISS_EVENT = "reflex:zh:signin-banner-dismissed";

function subscribeDismissed(callback: () => void) {
  window.addEventListener(DISMISS_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(DISMISS_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}
function getDismissedSnapshot(): boolean {
  try { return sessionStorage.getItem(DISMISS_KEY) === "1"; } catch { return false; }
}
function getServerDismissedSnapshot(): boolean { return true; }

export const GuestSignupBanner: React.FC = () => {
  const { user, isLoading, openAuthModal } = useAuth();
  const { language } = useLanguage();
  const isDismissed = useSyncExternalStore(subscribeDismissed, getDismissedSnapshot, getServerDismissedSnapshot);
  if (isLoading || user || isDismissed) return null;

  const copy =
    language === "vi"
      ? { message: "Đăng nhập để lưu lịch sử học tập của bạn", cta: "Đăng nhập ngay", dismissAria: "Đóng thông báo" }
      : language === "ko"
      ? { message: "학습 기록을 저장하려면 로그인하세요", cta: "지금 로그인", dismissAria: "배너 닫기" }
      : language === "ja"
      ? { message: "学習履歴を保存するにはログインしてください", cta: "今すぐログイン", dismissAria: "バナーを閉じる" }
      : { message: "Sign in to save your learning history", cta: "Sign in now", dismissAria: "Dismiss banner" };

  const handleDismiss = () => {
    try { sessionStorage.setItem(DISMISS_KEY, "1"); } catch {}
    window.dispatchEvent(new Event(DISMISS_EVENT));
  };

  return (
    <div role="region" aria-label={copy.message} className="relative w-full shrink-0 bg-[#FEF9E7] dark:bg-amber-500/10 border-b border-[#FDE68A] dark:border-amber-400/25 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-9 sm:px-12 py-1.5 sm:py-2 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 text-center">
        <div className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-bold text-[#44403C] dark:text-[#FDE68A]">
          <CloudUpload className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#16A34A] dark:text-[#4ADE80] shrink-0" />
          <span>{copy.message}</span>
        </div>
        <button type="button" onClick={() => openAuthModal("signin")} className="cursor-pointer inline-flex items-center px-3 py-1 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-[11px] sm:text-xs font-extrabold shadow-xs transition-colors">
          {copy.cta}
        </button>
      </div>
      <button type="button" onClick={handleDismiss} aria-label={copy.dismissAria} className="cursor-pointer absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 p-1 rounded-lg text-[#78716C] hover:text-[#1C1917] dark:text-slate-400 dark:hover:text-white">
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
