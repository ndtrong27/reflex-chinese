import type { HskLevel, NicheCategory } from "./drill";

export type StudyPlanSkillType = "reflex" | "vocab" | "listening" | "custom";

export interface StudyPlanItem {
  id: string;
  skillType: StudyPlanSkillType;
  resourceId?: string;
  customTitle?: string;
  dayNumber: number;
  isCompleted: boolean;
  completedAt?: string;
}

export interface StudyPlanData {
  description?: string;
  focusCategories: NicheCategory[];
  studyDays: number[];
  startDate: string;
  items: StudyPlanItem[];
}

export interface UserStudyPlan {
  title: string;
  targetLevel: HskLevel;
  dailyGoalMinutes: number;
  planData: StudyPlanData;
  updatedAt?: string;
}
