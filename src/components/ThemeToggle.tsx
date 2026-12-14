"use client";

import React from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";

interface ThemeToggleProps {
  className?: string;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ className = "" }) => {
  const { theme, toggleTheme } = useTheme();
  const { language, t } = useLanguage();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        language === "en"
          ? isDark
            ? "Switch to Light Mode"
            : "Switch to Dark Mode"
          : isDark
          ? "Chuyển sang chế độ Sáng"
          : "Chuyển sang chế độ Tối"
      }
      title={
        language === "en"
          ? isDark
            ? "Study Night Mode is ON - Click for Warm Light Mode"
            : "Warm Light Mode is ON - Click for Study Night Mode"
          : isDark
          ? "Chế độ Tối đang bật - Nhấn để đổi sang Sáng"
          : "Chế độ Sáng đang bật - Nhấn để đổi sang Tối"
      }
      className={`cursor-pointer group relative flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl border-2 transition-all duration-200 select-none min-h-[38px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A] ${
        isDark
          ? "bg-[#223039] border-[#2C3D48] text-[#86EFAC] hover:border-[#4ADE80]/50 hover:bg-[#293A45]"
          : "bg-[#F7F4EC] border-[#E7E2D7] text-[#1C1917] hover:bg-[#EFEADE] hover:border-[#D6CFC0]"
      } ${className}`}
    >
      <div className="relative w-4 h-4 flex items-center justify-center shrink-0">
        <Sun
          className={`w-4 h-4 text-[#F59E0B] transition-all duration-300 absolute inset-0 ${
            isDark ? "opacity-0 rotate-90 scale-50" : "opacity-100 rotate-0 scale-100"
          }`}
        />
        <Moon
          className={`w-4 h-4 text-[#4ADE80] transition-all duration-300 absolute inset-0 ${
            isDark ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-50"
          }`}
        />
      </div>

      <span className="text-xs font-bold tracking-wide hidden sm:inline-block min-w-[34px] text-center">
        {isDark ? t.header.themeDark : t.header.themeLight}
      </span>
    </button>
  );
};
