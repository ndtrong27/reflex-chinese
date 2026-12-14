"use client";

import React, { useState, useRef, useEffect, useId, useCallback } from "react";
import { useLanguage, Language } from "@/context/LanguageContext";
import { ChevronDown, Check, Globe } from "lucide-react";

interface LanguageOption {
  code: Language;
  short: string;
  label: string;
}

const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: "vi", short: "VI", label: "Tiếng Việt" },
  { code: "en", short: "EN", label: "English" },
  { code: "ko", short: "KO", label: "한국어" },
  { code: "ja", short: "JA", label: "日本語" },
];

interface LanguageToggleProps {
  variant?: "navy" | "adaptive";
}

export const LanguageToggle: React.FC<LanguageToggleProps> = () => {
  const { language, setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const pointerDownOnTriggerRef = useRef(false);

  const baseId = useId();
  const triggerId = `lang-trigger-${baseId}`;
  const menuId = `lang-menu-${baseId}`;

  const currentOption =
    LANGUAGE_OPTIONS.find((opt) => opt.code === language) || LANGUAGE_OPTIONS[0];

  const closeAndRestore = useCallback((options?: { fromPointer?: boolean }) => {
    setIsOpen(false);
    if (triggerRef.current) {
      if (options?.fromPointer) {
        triggerRef.current.focus({ focusVisible: false } as FocusOptions);
      } else {
        triggerRef.current.focus();
      }
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDownOutside = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleFocusInOutside = (e: FocusEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDownOutside);
    document.addEventListener("focusin", handleFocusInOutside);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDownOutside);
      document.removeEventListener("focusin", handleFocusInOutside);
    };
  }, [isOpen]);

  const focusItemAtIndex = (index: number) => {
    const clamped = (index + LANGUAGE_OPTIONS.length) % LANGUAGE_OPTIONS.length;
    itemRefs.current[clamped]?.focus({ preventScroll: true });
  };

  const handleTriggerPointerDown = () => {
    pointerDownOnTriggerRef.current = true;
  };

  const handleTriggerClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const fromKeyboard = e.detail === 0 && !pointerDownOnTriggerRef.current;
    pointerDownOnTriggerRef.current = false;

    setIsOpen((prev) => {
      const next = !prev;
      if (next && fromKeyboard) {
        requestAnimationFrame(() => {
          const activeIndex = LANGUAGE_OPTIONS.findIndex((o) => o.code === language);
          focusItemAtIndex(activeIndex >= 0 ? activeIndex : 0);
        });
      }
      return next;
    });
  };

  const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown" || e.key === "Home") {
      e.preventDefault();
      setIsOpen(true);
      requestAnimationFrame(() => {
        focusItemAtIndex(0);
      });
    } else if (e.key === "ArrowUp" || e.key === "End") {
      e.preventDefault();
      setIsOpen(true);
      requestAnimationFrame(() => {
        focusItemAtIndex(LANGUAGE_OPTIONS.length - 1);
      });
    } else if (e.key === "Escape" && isOpen) {
      e.preventDefault();
      e.stopPropagation();
      closeAndRestore();
    }
  };

  const handleMenuKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      closeAndRestore();
      return;
    }

    if (e.key === "Tab") {
      setIsOpen(false);
      return;
    }

    const supportsFocusGroup =
      typeof HTMLElement !== "undefined" && "focusGroup" in HTMLElement.prototype;
    if (supportsFocusGroup) return;

    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;

    e.preventDefault();
    e.stopPropagation();

    const activeEl = document.activeElement;
    const currentIndex = itemRefs.current.findIndex((el) => el === activeEl);

    if (e.key === "Home") {
      focusItemAtIndex(0);
    } else if (e.key === "End") {
      focusItemAtIndex(LANGUAGE_OPTIONS.length - 1);
    } else if (e.key === "ArrowDown") {
      focusItemAtIndex(currentIndex < 0 ? 0 : currentIndex + 1);
    } else if (e.key === "ArrowUp") {
      focusItemAtIndex(currentIndex < 0 ? LANGUAGE_OPTIONS.length - 1 : currentIndex - 1);
    }
  };

  const handleSelectLanguage = (
    code: Language,
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    const fromPointer = e.detail !== 0;
    setLanguage(code);
    closeAndRestore({ fromPointer });
  };

  const supportsFocusGroup =
    typeof HTMLElement !== "undefined" && "focusGroup" in HTMLElement.prototype;

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={isOpen ? menuId : undefined}
        aria-label={`${t.header.langSelect}: ${currentOption.label} (${currentOption.short})`}
        onPointerDown={handleTriggerPointerDown}
        onClick={handleTriggerClick}
        onKeyDown={handleTriggerKeyDown}
        className={`cursor-pointer inline-flex items-center justify-between gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl border-2 transition-all duration-150 min-h-[38px] min-w-[74px] text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A] bg-[#F7F4EC] dark:bg-[#223039] hover:bg-[#EFEADE] dark:hover:bg-[#2C3D48] text-[#1C1917] dark:text-[#F8FAFC] ${
          isOpen
            ? "border-[#16A34A] dark:border-[#4ADE80]"
            : "border-[#E7E2D7] dark:border-[#2C3D48]"
        }`}
      >
        <Globe className="w-3.5 h-3.5 text-[#16A34A] dark:text-[#4ADE80] shrink-0" aria-hidden="true" />
        <span className="text-[11px] font-extrabold tracking-wide text-[#1C1917] dark:text-[#F8FAFC]">
          {currentOption.short}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`w-3.5 h-3.5 text-[#57534E] dark:text-[#94A3B8] transition-transform duration-150 shrink-0 ${
            isOpen ? "rotate-180 text-[#16A34A] dark:text-[#4ADE80]" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div
          id={menuId}
          aria-labelledby={triggerId}
          role={supportsFocusGroup ? undefined : "menu"}
          onKeyDown={handleMenuKeyDown}
          {...({
            focusgroup: "menu nomemory",
          } as React.HTMLAttributes<HTMLDivElement>)}
          className="absolute right-0 mt-2 w-44 rounded-2xl bg-white dark:bg-[#1A242B] border-2 border-[#E7E2D7] dark:border-[#2C3D48] shadow-xl p-1.5 z-50"
        >
          <div role="group" aria-label={t.header.langSelect} className="space-y-0.5">
            {LANGUAGE_OPTIONS.map((option, idx) => {
              const isSelected = language === option.code;
              return (
                <button
                  key={option.code}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  type="button"
                  role="menuitemradio"
                  aria-checked={isSelected}
                  lang={option.code}
                  onPointerMove={(e) => {
                    e.currentTarget.focus({
                      focusVisible: false,
                      preventScroll: true,
                    } as FocusOptions);
                  }}
                  onClick={(e) => handleSelectLanguage(option.code, e)}
                  className={`cursor-pointer w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs transition-colors min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A] ${
                    isSelected
                      ? "bg-[#16A34A] text-white font-bold shadow-xs"
                      : "text-[#1C1917] dark:text-[#F8FAFC] hover:bg-[#F7F4EC] dark:hover:bg-[#223039] font-semibold"
                  }`}
                >
                  <span
                    className={`text-[10px] font-mono uppercase px-1.5 py-0.5 rounded-md ${
                      isSelected
                        ? "bg-white/20 text-white font-bold"
                        : "bg-[#DCFCE7] dark:bg-emerald-500/20 text-[#15803D] dark:text-[#86EFAC] font-bold"
                    }`}
                  >
                    {option.short}
                  </span>
                  <span className="truncate">{option.label}</span>
                  <span aria-hidden="true" className="ml-auto w-3.5 h-3.5 flex items-center justify-center shrink-0">
                    {isSelected && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
