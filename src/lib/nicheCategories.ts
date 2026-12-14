import { NicheCategory } from "@/types/drill";
import type { Language } from "@/context/LanguageContext";

export interface NicheCategoryOption {
  id: NicheCategory | "ALL";
  labels: Record<Language, string>;
}

export const NICHE_CATEGORY_OPTIONS: NicheCategoryOption[] = [
  {
    id: "ALL",
    labels: {
      vi: "Tất cả gói",
      en: "All Packs",
      ko: "전체 팩",
      ja: "すべて",
    },
  },
  {
    id: "workplace",
    labels: {
      vi: "Công sở & Kinh doanh",
      en: "Workplace & Business",
      ko: "직장 · 비즈니스",
      ja: "ビジネス・職場",
    },
  },
  {
    id: "interview",
    labels: {
      vi: "Phỏng vấn",
      en: "Interviews",
      ko: "면접",
      ja: "面接",
    },
  },
  {
    id: "daily",
    labels: {
      vi: "Đời sống & Trà sữa",
      en: "Daily & Café",
      ko: "일상 · 카페",
      ja: "日常・カフェ",
    },
  },
  {
    id: "travel",
    labels: {
      vi: "Du lịch Trung Quốc",
      en: "China Travel",
      ko: "중국 여행",
      ja: "中国旅行",
    },
  },
  {
    id: "academic",
    labels: {
      vi: "Học thuật & HSK",
      en: "Academic & HSK",
      ko: "학술 · HSK",
      ja: "学術・HSK",
    },
  },
];

export function getNicheCategoryLabel(
  id: NicheCategory | "ALL",
  language: Language
): string {
  const opt = NICHE_CATEGORY_OPTIONS.find((item) => item.id === id);
  return opt ? opt.labels[language] || opt.labels.vi : id;
}

export function resolveItemCategory(
  explicit: NicheCategory | undefined,
  iconName: string
): NicheCategory {
  if (explicit) return explicit;
  switch (iconName) {
    case "Briefcase":
      return "workplace";
    case "Target":
      return "interview";
    case "Coffee":
      return "daily";
    case "Plane":
      return "travel";
    case "GraduationCap":
      return "academic";
    default:
      return "workplace";
  }
}
