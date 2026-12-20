"use client";

import React from "react";
import Link from "next/link";
import { Volume2, VolumeX, Sparkles, CalendarCheck2, LogIn, LogOut } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageToggle } from "./LanguageToggle";
import { KunLogo } from "./KunLogo";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import { GuestSignupBanner } from "./GuestSignupBanner";

interface HeaderProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenPricing: () => void;
  onLogoClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  soundEnabled,
  onToggleSound,
  onOpenPricing,
  onLogoClick,
}) => {
  const { language, t } = useLanguage();
  const { user, openAuthModal, signOut } = useAuth();
  const isVi = language === "vi";

  return (
    <>
      <header className="sticky top-0 z-40 w-full shrink-0 kun-floating-header">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2">
        {/* Kun Brand Logo */}
        <button
          type="button"
          onClick={onLogoClick}
          className="group flex items-center min-w-0 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] rounded-xl"
          aria-label="ReflexChinese Home"
        >
          <KunLogo
            size="md"
            showBadge={false}
            subtitle={t.header.subtitle}
          />
        </button>

        {/* Clean Controls: Language, Sound, Theme */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <Link href="/study-plan" title={isVi ? "Kế hoạch học tập" : "Study Plan"} className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl bg-[#DCFCE7] dark:bg-emerald-500/15 text-[#15803D] dark:text-[#86EFAC] hover:bg-[#BBF7D0] border-2 border-[#86EFAC] dark:border-emerald-400/30 text-xs font-extrabold transition-colors min-h-[38px]"><CalendarCheck2 className="w-4 h-4 shrink-0" /><span className="hidden sm:inline">{isVi ? "Kế hoạch" : "Study Plan"}</span></Link>
          {user ? (
            <button type="button" onClick={() => void signOut()} title={`${user.email ?? ""} — ${isVi ? "Đăng xuất" : "Sign out"}`} className="cursor-pointer inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl bg-[#F0F4FC] dark:bg-[#1F2A40] text-[#171923] dark:text-[#F8FAFC] border-2 border-[#DCE5F5] dark:border-[#2B3A57] text-xs font-bold transition-colors min-h-[38px] max-w-[140px]">
              <span className="w-5 h-5 rounded-full bg-[#16A34A] text-white text-[10px] font-extrabold flex items-center justify-center shrink-0 uppercase">{(user.email?.[0] ?? "U").toUpperCase()}</span>
              <span className="hidden md:inline truncate">{user.email?.split("@")[0]}</span>
              <LogOut className="w-3.5 h-3.5 text-[#78716C] shrink-0" />
            </button>
          ) : (
            <button type="button" onClick={() => openAuthModal("signin")} className="cursor-pointer inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl bg-[#F0F4FC] dark:bg-[#1F2A40] text-[#171923] dark:text-[#F8FAFC] border-2 border-[#DCE5F5] dark:border-[#2B3A57] text-xs font-extrabold transition-colors min-h-[38px]">
              <LogIn className="w-3.5 h-3.5 text-[#16A34A] shrink-0" />
              <span className="hidden sm:inline">{isVi ? "Đăng nhập" : "Sign in"}</span>
            </button>
          )}
          {/* Language Toggle: VI / EN / KO / JA */}
          <LanguageToggle variant="adaptive" />

          {/* Sound Toggle */}
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? t.header.soundMute : t.header.soundUnmute}
            title={soundEnabled ? t.header.soundMute : t.header.soundUnmute}
            className="cursor-pointer p-2 rounded-xl bg-[#F0F4FC] dark:bg-[#1F2A40] text-[#171923] dark:text-[#F8FAFC] hover:bg-[#E2EAF9] dark:hover:bg-[#2B3A57] border-2 border-[#DCE5F5] dark:border-[#2B3A57] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] min-w-[38px] min-h-[38px] flex items-center justify-center"
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 text-[#DC2626] dark:text-[#60A5FA]" />
            ) : (
              <VolumeX className="w-4 h-4 text-[#78716C] dark:text-slate-400" />
            )}
          </button>

          {/* Theme Toggle */}
          <ThemeToggle />

          {/* Upgrade CTA Button for Mobile */}
          <button
            type="button"
            onClick={onOpenPricing}
            aria-label={t.header.upgradePro}
            className="cursor-pointer md:hidden p-2 rounded-xl btn-gamified-green flex items-center justify-center min-w-[38px] min-h-[38px] font-bold"
          >
            <Sparkles className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
      <GuestSignupBanner />
    </>
  );
};
