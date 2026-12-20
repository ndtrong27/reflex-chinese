import type { HskLevel, NicheCategory } from "@/types/drill";
import type { StudyPlanData, StudyPlanItem, StudyPlanSkillType, UserStudyPlan } from "@/types/studyPlan";
import { createClient } from "@/lib/supabase/client";

export const APP_ID = "chinese" as const;
export const LOCAL_STUDY_PLAN_KEY = "reflex_zh_study_plan_v1";

const VALID_LEVELS: HskLevel[] = ["H1","H2","H3","H4","H5+"];
const VALID_CATEGORIES: NicheCategory[] = ["workplace", "interview", "daily", "travel", "academic"];
const VALID_SKILLS: StudyPlanSkillType[] = ["reflex", "vocab", "listening", "custom"];

export function getTodayIsoDate(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

export function sanitizeStudyPlan(input: unknown): UserStudyPlan | null {
  if (!input || typeof input !== "object") return null;
  const obj = input as Record<string, unknown>;
  const rawTitle = typeof obj.title === "string" ? obj.title.trim() : "";
  const title = (rawTitle || "Kế hoạch học tập của tôi").slice(0, 120);
  const targetLevel = VALID_LEVELS.includes(obj.targetLevel as HskLevel)
    ? (obj.targetLevel as HskLevel)
    : "H3";
  const rawMinutes = Number(obj.dailyGoalMinutes);
  const dailyGoalMinutes = Number.isFinite(rawMinutes) ? Math.min(240, Math.max(5, Math.round(rawMinutes))) : 15;
  const rawPlanData = obj.planData && typeof obj.planData === "object" ? (obj.planData as Record<string, unknown>) : {};
  const description = typeof rawPlanData.description === "string" ? rawPlanData.description.trim().slice(0, 500) : undefined;
  const focusCategories = Array.isArray(rawPlanData.focusCategories)
    ? Array.from(new Set(rawPlanData.focusCategories.filter((c): c is NicheCategory => VALID_CATEGORIES.includes(c as NicheCategory))))
    : [];
  const studyDays = Array.isArray(rawPlanData.studyDays)
    ? Array.from(new Set(rawPlanData.studyDays.map((d) => Number(d)).filter((d) => Number.isInteger(d) && d >= 1 && d <= 7))).sort((a, b) => a - b)
    : [1, 2, 3, 4, 5];
  const startDate = typeof rawPlanData.startDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(rawPlanData.startDate)
    ? rawPlanData.startDate
    : getTodayIsoDate();
  const rawItems = Array.isArray(rawPlanData.items) ? rawPlanData.items : [];
  const items: StudyPlanItem[] = [];
  for (let i = 0; i < Math.min(rawItems.length, 150); i++) {
    const item = rawItems[i];
    if (!item || typeof item !== "object") continue;
    const it = item as Record<string, unknown>;
    const skillType = VALID_SKILLS.includes(it.skillType as StudyPlanSkillType) ? (it.skillType as StudyPlanSkillType) : "custom";
    const id = typeof it.id === "string" && it.id.trim().length > 0 ? it.id.trim().slice(0, 80) : `item-${i + 1}`;
    const resourceId = typeof it.resourceId === "string" && it.resourceId.trim().length > 0 ? it.resourceId.trim().slice(0, 120) : undefined;
    const customTitle = typeof it.customTitle === "string" && it.customTitle.trim().length > 0 ? it.customTitle.trim().slice(0, 140) : undefined;
    const rawDay = Number(it.dayNumber);
    const dayNumber = Number.isInteger(rawDay) && rawDay >= 1 && rawDay <= 90 ? rawDay : 1;
    const isCompleted = Boolean(it.isCompleted);
    const completedAt = isCompleted && typeof it.completedAt === "string" ? it.completedAt : undefined;
    items.push({ id, skillType, resourceId, customTitle, dayNumber, isCompleted, completedAt });
  }
  const planData: StudyPlanData = { description, focusCategories, studyDays: studyDays.length > 0 ? studyDays : [1, 2, 3, 4, 5], startDate, items };
  return { title, targetLevel, dailyGoalMinutes, planData, updatedAt: typeof obj.updatedAt === "string" ? obj.updatedAt : undefined };
}

export function loadLocalStudyPlan(): UserStudyPlan | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(LOCAL_STUDY_PLAN_KEY);
    return raw ? sanitizeStudyPlan(JSON.parse(raw)) : null;
  } catch { return null; }
}

export function saveLocalStudyPlan(plan: UserStudyPlan): void {
  if (typeof window === "undefined") return;
  try { localStorage.setItem(LOCAL_STUDY_PLAN_KEY, JSON.stringify({ ...plan, updatedAt: new Date().toISOString() })); } catch {}
}

export function clearLocalStudyPlan(): void {
  if (typeof window === "undefined") return;
  try { localStorage.removeItem(LOCAL_STUDY_PLAN_KEY); } catch {}
}

export async function fetchRemoteStudyPlan(userId?: string): Promise<UserStudyPlan | null> {
  const supabase = createClient();
  if (supabase && userId) {
    const { data, error } = await supabase
      .from("user_app_study_plans")
      .select("user_id, app_id, title, target_level, daily_goal_minutes, plan_data, updated_at")
      .eq("user_id", userId)
      .eq("app_id", APP_ID)
      .maybeSingle();
    if (error) throw new Error(error.message || "Không thể tải kế hoạch học tập.");
    if (!data) return null;
    return sanitizeStudyPlan({ title: data.title, targetLevel: data.target_level, dailyGoalMinutes: data.daily_goal_minutes, planData: data.plan_data, updatedAt: data.updated_at });
  }
  const res = await fetch("/api/study-plan", { method: "GET", cache: "no-store", credentials: "include" });
  if (res.status === 401) throw new Error("Phiên đăng nhập chưa được xác thực.");
  if (!res.ok) throw new Error("Không thể tải kế hoạch học tập.");
  const json = (await res.json()) as { plan: UserStudyPlan | null };
  return json.plan ? sanitizeStudyPlan(json.plan) : null;
}

export async function saveRemoteStudyPlan(plan: UserStudyPlan, userId?: string): Promise<UserStudyPlan> {
  const sanitized = sanitizeStudyPlan(plan) ?? plan;
  const supabase = createClient();
  if (supabase && userId) {
    const { data, error } = await supabase
      .from("user_app_study_plans")
      .upsert({ user_id: userId, app_id: APP_ID, title: sanitized.title, target_level: sanitized.targetLevel, daily_goal_minutes: sanitized.dailyGoalMinutes, plan_data: sanitized.planData }, { onConflict: "user_id,app_id" })
      .select("user_id, app_id, title, target_level, daily_goal_minutes, plan_data, updated_at")
      .single();
    if (error || !data) throw new Error(error?.message || "Không thể lưu kế hoạch học tập.");
    return sanitizeStudyPlan({ title: data.title, targetLevel: data.target_level, dailyGoalMinutes: data.daily_goal_minutes, planData: data.plan_data, updatedAt: data.updated_at }) ?? sanitized;
  }
  const res = await fetch("/api/study-plan", { method: "PUT", headers: { "Content-Type": "application/json" }, credentials: "include", body: JSON.stringify(sanitized) });
  if (!res.ok) throw new Error("Không thể lưu kế hoạch học tập.");
  const json = (await res.json()) as { plan: UserStudyPlan };
  return sanitizeStudyPlan(json.plan) ?? sanitized;
}

export async function deleteRemoteStudyPlan(userId?: string): Promise<void> {
  const supabase = createClient();
  if (supabase && userId) {
    const { error } = await supabase.from("user_app_study_plans").delete().eq("user_id", userId).eq("app_id", APP_ID);
    if (error) throw new Error(error.message || "Không thể xóa kế hoạch học tập.");
    return;
  }
  const res = await fetch("/api/study-plan", { method: "DELETE", credentials: "include" });
  if (!res.ok && res.status !== 401) throw new Error("Không thể xóa kế hoạch học tập.");
}

export async function markStudyPlanResourceCompleted(skillType: Exclude<StudyPlanSkillType, "custom">, resourceId: string, userId?: string | null): Promise<void> {
  try {
    const isAuthenticated = Boolean(userId);
    const basePlan = isAuthenticated ? await fetchRemoteStudyPlan(userId ?? undefined) : loadLocalStudyPlan();
    if (!basePlan) return;
    const targetIndex = basePlan.planData.items.findIndex((item) => item.skillType === skillType && item.resourceId === resourceId && !item.isCompleted);
    if (targetIndex === -1) return;
    const updatedItems = basePlan.planData.items.map((item, idx) => idx === targetIndex ? { ...item, isCompleted: true, completedAt: new Date().toISOString() } : item);
    const updatedPlan: UserStudyPlan = { ...basePlan, planData: { ...basePlan.planData, items: updatedItems }, updatedAt: new Date().toISOString() };
    if (isAuthenticated && userId) await saveRemoteStudyPlan(updatedPlan, userId);
    else saveLocalStudyPlan(updatedPlan);
  } catch { /* non-blocking */ }
}
