"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import Link from "next/link";
import {
  CalendarCheck2, CheckCircle2, Circle, Clock, Cloud, CloudOff,
  Plus, Save, Trash2, Play, Sparkles, Zap, BookOpen, Headphones,
  FileText, ArrowLeft, Loader2, LogIn, RotateCcw,
} from "lucide-react";
import { DRILL_TOPICS } from "@/data/topics";
import { VOCAB_DECKS } from "@/data/vocabDecks";
import { LISTENING_DECKS } from "@/data/listeningDecks";
import { NICHE_CATEGORY_OPTIONS, getNicheCategoryLabel } from "@/lib/nicheCategories";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import type { HskLevel, NicheCategory } from "@/types/drill";
import type { StudyPlanItem, StudyPlanSkillType, UserStudyPlan } from "@/types/studyPlan";
import {
  clearLocalStudyPlan, deleteRemoteStudyPlan, fetchRemoteStudyPlan,
  getTodayIsoDate, loadLocalStudyPlan, saveLocalStudyPlan, saveRemoteStudyPlan,
} from "@/lib/studyPlanStorage";

const LEVELS: HskLevel[] = ["H1","H2","H3","H4","H5+"];
const DAILY_MINUTE_PRESETS = [10, 15, 20, 30, 45, 60];

function buildStarterPlan(preset: "workplace" | "interview" | "blank", isVi: boolean): UserStudyPlan {
  const startDate = getTodayIsoDate();
  if (preset === "blank") {
    return {
      title: isVi ? "Kế hoạch học Tiếng Trung của tôi" : "My Chinese Study Plan",
      targetLevel: "H2",
      dailyGoalMinutes: 15,
      planData: { description: "", focusCategories: ["daily"], studyDays: [1, 2, 3, 4, 5], startDate, items: [] },
    };
  }
  const pickTopics = preset === "interview" ? DRILL_TOPICS.filter((t) => t.category === "interview").slice(0, 2) : DRILL_TOPICS.slice(0, 2);
  const pickVocab = preset === "interview" ? VOCAB_DECKS.filter((d) => d.id.includes("interview")).slice(0, 1) : VOCAB_DECKS.slice(0, 1);
  const pickListening = LISTENING_DECKS.slice(0, 1);
  const items: StudyPlanItem[] = [];
  if (pickTopics[0]) items.push({ id: `s-r1-${Date.now()}`, skillType: "reflex", resourceId: pickTopics[0].id, dayNumber: 1, isCompleted: false });
  if (pickVocab[0]) items.push({ id: `s-v1-${Date.now() + 1}`, skillType: "vocab", resourceId: pickVocab[0].id, dayNumber: 1, isCompleted: false });
  if (pickListening[0]) items.push({ id: `s-l1-${Date.now() + 2}`, skillType: "listening", resourceId: pickListening[0].id, dayNumber: 2, isCompleted: false });
  if (pickTopics[1]) items.push({ id: `s-r2-${Date.now() + 3}`, skillType: "reflex", resourceId: pickTopics[1].id, dayNumber: 3, isCompleted: false });
  return {
    title: preset === "interview" ? (isVi ? "Lộ trình Phỏng vấn Tiếng Trung 5 ngày" : "5-Day Chinese Interview Prep") : (isVi ? "Lộ trình Giao tiếp Tiếng Trung 7 ngày" : "7-Day Chinese Daily Sprint"),
    targetLevel: "H2",
    dailyGoalMinutes: preset === "interview" ? 20 : 15,
    planData: { focusCategories: preset === "interview" ? ["interview", "workplace"] : ["workplace", "daily"], studyDays: [1, 2, 3, 4, 5], startDate, items },
  };
}

export const StudyPlanWorkspace: React.FC = () => {
  const { user, isLoading: isAuthLoading, openAuthModal } = useAuth();
  const { language } = useLanguage();
  const isVi = language === "vi";
  const [plan, setPlan] = useState<UserStudyPlan | null>(null);
  const [isLoadingPlan, setIsLoadingPlan] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [newDay, setNewDay] = useState<number>(1);
  const [newSkill, setNewSkill] = useState<StudyPlanSkillType>("reflex");
  const [newResourceId, setNewResourceId] = useState<string>(DRILL_TOPICS[0]?.id ?? "");
  const [newCustomTitle, setNewCustomTitle] = useState<string>("");

  const flashStatus = useCallback((msg: string) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage((prev) => (prev === msg ? null : prev)), 3500);
  }, []);

  useEffect(() => {
    if (isAuthLoading) return;
    let cancelled = false;
    async function loadPlan() {
      setIsLoadingPlan(true); setErrorMessage(null);
      try {
        const localPlan = loadLocalStudyPlan();
        if (!user) { if (!cancelled) { setPlan(localPlan); setIsLoadingPlan(false); } return; }
        const remotePlan = await fetchRemoteStudyPlan(user.id);
        if (cancelled) return;
        if (remotePlan) { setPlan(remotePlan); clearLocalStudyPlan(); }
        else if (localPlan) {
          const synced = await saveRemoteStudyPlan(localPlan, user.id);
          clearLocalStudyPlan();
          if (!cancelled) { setPlan(synced); flashStatus(isVi ? "Đã đồng bộ kế hoạch lên tài khoản!" : "Synced to account!"); }
        } else setPlan(null);
      } catch (err) {
        if (!cancelled) { setErrorMessage(err instanceof Error ? err.message : "Lỗi tải kế hoạch."); setPlan(user ? null : loadLocalStudyPlan()); }
      } finally { if (!cancelled) setIsLoadingPlan(false); }
    }
    void loadPlan();
    return () => { cancelled = true; };
  }, [user, isAuthLoading, flashStatus, isVi]);

  const handleSkillChange = (nextSkill: StudyPlanSkillType) => {
    setNewSkill(nextSkill);
    if (nextSkill === "reflex") setNewResourceId(DRILL_TOPICS[0]?.id ?? "");
    else if (nextSkill === "vocab") setNewResourceId(VOCAB_DECKS[0]?.id ?? "");
    else if (nextSkill === "listening") setNewResourceId(LISTENING_DECKS[0]?.id ?? "");
    else setNewResourceId("");
  };

  const persistPlan = useCallback(async (nextPlan: UserStudyPlan, showToast = true) => {
    setPlan(nextPlan); setErrorMessage(null);
    if (!user) { saveLocalStudyPlan(nextPlan); if (showToast) flashStatus(isVi ? "Đã lưu trên máy!" : "Saved locally!"); return; }
    setIsSaving(true);
    try {
      const saved = await saveRemoteStudyPlan(nextPlan, user.id);
      setPlan(saved); clearLocalStudyPlan();
      if (showToast) flashStatus(isVi ? "Đã lưu lên tài khoản!" : "Study plan saved!");
    } catch (err) { setErrorMessage(err instanceof Error ? err.message : "Không thể lưu kế hoạch."); }
    finally { setIsSaving(false); }
  }, [user, flashStatus, isVi]);

  const handleToggleDay = (dayVal: number) => {
    if (!plan) return;
    const exists = plan.planData.studyDays.includes(dayVal);
    const nextDays = exists ? plan.planData.studyDays.filter((d) => d !== dayVal) : [...plan.planData.studyDays, dayVal].sort((a, b) => a - b);
    if (nextDays.length > 0) setPlan({ ...plan, planData: { ...plan.planData, studyDays: nextDays } });
  };
  const handleToggleCategory = (cat: NicheCategory) => {
    if (!plan) return;
    const exists = plan.planData.focusCategories.includes(cat);
    const nextCats = exists ? plan.planData.focusCategories.filter((c) => c !== cat) : [...plan.planData.focusCategories, cat];
    setPlan({ ...plan, planData: { ...plan.planData, focusCategories: nextCats } });
  };
  const handleAddItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!plan || (newSkill === "custom" ? !newCustomTitle.trim() : !newResourceId)) return;
    const item: StudyPlanItem = { id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, skillType: newSkill, resourceId: newSkill === "custom" ? undefined : newResourceId, customTitle: newSkill === "custom" ? newCustomTitle.trim() : undefined, dayNumber: Math.max(1, Math.min(90, newDay)), isCompleted: false };
    setNewCustomTitle("");
    await persistPlan({ ...plan, planData: { ...plan.planData, items: [...plan.planData.items, item] } }, false);
  };
  const handleToggleItemComplete = async (itemId: string) => {
    if (!plan) return;
    await persistPlan({ ...plan, planData: { ...plan.planData, items: plan.planData.items.map((item) => item.id === itemId ? { ...item, isCompleted: !item.isCompleted, completedAt: !item.isCompleted ? new Date().toISOString() : undefined } : item) } }, false);
  };
  const handleRemoveItem = async (itemId: string) => {
    if (!plan) return;
    await persistPlan({ ...plan, planData: { ...plan.planData, items: plan.planData.items.filter((item) => item.id !== itemId) } }, false);
  };
  const handleDeletePlan = async () => {
    if (!plan || (typeof window !== "undefined" && !window.confirm(isVi ? "Bạn có chắc muốn xóa kế hoạch hiện tại?" : "Delete current study plan?"))) return;
    setIsSaving(true);
    try { clearLocalStudyPlan(); if (user) await deleteRemoteStudyPlan(user.id); setPlan(null); flashStatus(isVi ? "Đã xóa kế hoạch." : "Deleted."); }
    catch (err) { setErrorMessage(err instanceof Error ? err.message : "Không thể xóa."); }
    finally { setIsSaving(false); }
  };

  const getItemDisplayInfo = useCallback((item: StudyPlanItem) => {
    if (item.skillType === "reflex" && item.resourceId) {
      const topic = DRILL_TOPICS.find((t) => t.id === item.resourceId);
      return { title: topic ? (isVi ? topic.titleVi : topic.titleEn) : item.customTitle || item.resourceId, href: `/?skill=reflex&topic=${encodeURIComponent(item.resourceId)}` };
    }
    if (item.skillType === "vocab" && item.resourceId) {
      const deck = VOCAB_DECKS.find((d) => d.id === item.resourceId);
      return { title: deck ? (isVi ? deck.titleVi : deck.titleEn) : item.customTitle || item.resourceId, href: `/?skill=vocab&deck=${encodeURIComponent(item.resourceId)}` };
    }
    if (item.skillType === "listening" && item.resourceId) {
      const deck = LISTENING_DECKS.find((d) => d.id === item.resourceId);
      return { title: deck ? (isVi ? deck.titleVi : deck.titleEn) : item.customTitle || item.resourceId, href: `/?skill=listening&deck=${encodeURIComponent(item.resourceId)}` };
    }
    return { title: item.customTitle || (isVi ? "Tự học" : "Custom"), href: null };
  }, [isVi]);

  const groupedByDay = useMemo(() => {
    if (!plan) return [];
    const map = new Map<number, StudyPlanItem[]>();
    for (const item of plan.planData.items) { const list = map.get(item.dayNumber) ?? []; list.push(item); map.set(item.dayNumber, list); }
    return Array.from(map.entries()).sort((a, b) => a[0] - b[0]);
  }, [plan]);

  const progressStats = useMemo(() => {
    const total = plan?.planData.items.length ?? 0;
    const completed = plan?.planData.items.filter((i) => i.isCompleted).length ?? 0;
    return { total, completed, percent: total > 0 ? Math.round((completed / total) * 100) : 0 };
  }, [plan]);

  const weekdays = isVi
    ? [{ value: 1, label: "T2" }, { value: 2, label: "T3" }, { value: 3, label: "T4" }, { value: 4, label: "T5" }, { value: 5, label: "T6" }, { value: 6, label: "T7" }, { value: 7, label: "CN" }]
    : [{ value: 1, label: "Mon" }, { value: 2, label: "Tue" }, { value: 3, label: "Wed" }, { value: 4, label: "Thu" }, { value: 5, label: "Fri" }, { value: 6, label: "Sat" }, { value: 7, label: "Sun" }];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/" className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-[#1A242B] border-2 border-[#E7E2D7] dark:border-[#2C3D48] text-xs font-extrabold"><ArrowLeft className="w-4 h-4 text-[#16A34A]" /><span>{isVi ? "Về trang luyện tập" : "Back to Practice"}</span></Link>
        {user ? (
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#DCFCE7] dark:bg-emerald-500/15 border border-[#86EFAC] text-xs font-bold text-[#15803D] dark:text-[#86EFAC]"><Cloud className="w-4 h-4" /><span>{isVi ? "Đã đồng bộ" : "Synced"} ({user.email})</span></div>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FEF3C7] dark:bg-amber-500/15 border border-[#FDE68A] text-xs font-bold text-[#92400E] dark:text-[#FCD34D]"><CloudOff className="w-3.5 h-3.5" />{isVi ? "Lưu tạm (Guest)" : "Local (Guest)"}</span>
            <button type="button" onClick={() => openAuthModal("signin")} className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl btn-gamified-green text-xs font-extrabold"><LogIn className="w-3.5 h-3.5" /><span>{isVi ? "Đăng nhập để lưu" : "Sign in"}</span></button>
          </div>
        )}
      </div>
      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DCFCE7] dark:bg-emerald-500/15 border-2 border-[#86EFAC] text-xs font-extrabold text-[#15803D] dark:text-[#86EFAC]"><CalendarCheck2 className="w-3.5 h-3.5" /><span>{isVi ? "Kế hoạch học tập" : "Study Plan"} — ReflexChinese</span></div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{isVi ? "Lộ trình học Tiếng Trung của bạn" : "Your Chinese Learning Roadmap"}</h1>
      </div>
      {statusMessage && <div className="flex items-center gap-2 p-3.5 rounded-2xl bg-[#DCFCE7] dark:bg-emerald-500/15 border-2 border-[#86EFAC] text-xs sm:text-sm font-bold text-[#15803D] dark:text-[#86EFAC]"><CheckCircle2 className="w-4 h-4 shrink-0" /><span>{statusMessage}</span></div>}
      {errorMessage && <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-500/10 border-2 border-rose-200 text-xs sm:text-sm font-bold text-rose-700 dark:text-rose-300">{errorMessage}</div>}
      {isLoadingPlan ? (
        <div className="glass-card rounded-3xl p-12 flex flex-col items-center justify-center gap-3"><Loader2 className="w-7 h-7 animate-spin text-[#16A34A]" /><span className="text-sm font-bold">{isVi ? "Đang tải kế hoạch..." : "Loading plan..."}</span></div>
      ) : !plan ? (
        <div className="glass-card rounded-3xl p-6 sm:p-10 text-center space-y-6">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-[#DCFCE7] dark:bg-emerald-500/20 border-2 border-[#86EFAC] flex items-center justify-center text-[#16A34A]"><Sparkles className="w-7 h-7" /></div>
          <div className="space-y-1.5 max-w-md mx-auto">
            <h2 className="text-xl font-extrabold">{isVi ? "Bạn chưa có kế hoạch học tập nào" : "No study plan yet"}</h2>
            <p className="text-sm text-[#57534E] dark:text-[#94A3B8]">{isVi ? "Chọn nhanh lộ trình mẫu hoặc tự tạo kế hoạch riêng." : "Pick a starter roadmap or start blank."}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl mx-auto">
            <button type="button" onClick={() => void persistPlan(buildStarterPlan("workplace", isVi), true)} className="cursor-pointer p-4 rounded-2xl btn-gamified-green font-extrabold text-sm flex flex-col items-center gap-1.5"><Zap className="w-5 h-5" /><span>{isVi ? "Giao tiếp 7 ngày" : "7-Day Daily"}</span></button>
            <button type="button" onClick={() => void persistPlan(buildStarterPlan("interview", isVi), true)} className="cursor-pointer p-4 rounded-2xl btn-gamified-sky font-extrabold text-sm flex flex-col items-center gap-1.5"><BookOpen className="w-5 h-5" /><span>{isVi ? "Phỏng vấn 5 ngày" : "5-Day Interview"}</span></button>
            <button type="button" onClick={() => void persistPlan(buildStarterPlan("blank", isVi), true)} className="cursor-pointer p-4 rounded-2xl bg-[#F7F4EC] dark:bg-[#223039] border-2 border-[#E7E2D7] dark:border-[#2C3D48] font-extrabold text-sm flex flex-col items-center gap-1.5"><Plus className="w-5 h-5 text-[#16A34A]" /><span>{isVi ? "Tự tạo từ đầu" : "Start blank"}</span></button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <section className="lg:col-span-5 glass-card rounded-3xl p-5 sm:p-6 space-y-5">
            <div className="p-4 rounded-2xl bg-[#F7F4EC] dark:bg-[#223039] border-2 border-[#E7E2D7] dark:border-[#2C3D48] space-y-2">
              <div className="flex items-center justify-between text-xs font-extrabold"><span>{isVi ? "Tiến độ" : "Progress"}</span><span className="text-[#16A34A] tabular-nums">{progressStats.completed}/{progressStats.total} ({progressStats.percent}%)</span></div>
              <div className="w-full h-2.5 rounded-full bg-[#E7E2D7] dark:bg-[#11181C] overflow-hidden"><div className="h-full rounded-full bg-[#16A34A] transition-all duration-500" style={{ width: `${progressStats.percent}%` }} /></div>
            </div>
            <div className="space-y-1.5">
              <label htmlFor="plan-title" className="block text-xs font-extrabold">{isVi ? "Tên kế hoạch" : "Plan title"}</label>
              <input id="plan-title" type="text" maxLength={120} value={plan.title} onChange={(e) => setPlan({ ...plan, title: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#11181C] border-2 border-[#E7E2D7] dark:border-[#2C3D48] text-sm font-bold" />
            </div>
            <div className="space-y-1.5">
              <span className="block text-xs font-extrabold">{isVi ? "Mục tiêu cấp độ" : "Target level"}</span>
              <div className="grid grid-cols-5 gap-1.5">{LEVELS.map((lvl) => <button key={lvl} type="button" onClick={() => setPlan({ ...plan, targetLevel: lvl })} className={`cursor-pointer py-2 rounded-xl text-xs font-extrabold border-2 ${plan.targetLevel === lvl ? "bg-[#16A34A] text-white border-[#15803D]" : "bg-white dark:bg-[#11181C] border-[#E7E2D7] dark:border-[#2C3D48]"}`}>{lvl}</button>)}</div>
            </div>
            <div className="space-y-1.5">
              <span className="flex items-center gap-1.5 text-xs font-extrabold"><Clock className="w-3.5 h-3.5 text-[#16A34A]" />{isVi ? "Mục tiêu mỗi ngày" : "Daily goal"}: {plan.dailyGoalMinutes}m</span>
              <div className="grid grid-cols-6 gap-1.5">{DAILY_MINUTE_PRESETS.map((mins) => <button key={mins} type="button" onClick={() => setPlan({ ...plan, dailyGoalMinutes: mins })} className={`cursor-pointer py-1.5 rounded-xl text-xs font-extrabold border-2 ${plan.dailyGoalMinutes === mins ? "bg-[#16A34A] text-white border-[#15803D]" : "bg-white dark:bg-[#11181C] border-[#E7E2D7] dark:border-[#2C3D48]"}`}>{mins}m</button>)}</div>
            </div>
            <div className="space-y-1.5">
              <span className="block text-xs font-extrabold">{isVi ? "Ngày học trong tuần" : "Study days"}</span>
              <div className="grid grid-cols-7 gap-1.5">{weekdays.map((day) => <button key={day.value} type="button" onClick={() => handleToggleDay(day.value)} className={`cursor-pointer py-2 rounded-xl text-[11px] font-extrabold border-2 ${plan.planData.studyDays.includes(day.value) ? "bg-[#DCFCE7] dark:bg-emerald-500/20 text-[#15803D] border-[#86EFAC]" : "bg-white dark:bg-[#11181C] border-[#E7E2D7] dark:border-[#2C3D48]"}`}>{day.label}</button>)}</div>
            </div>
            <div className="space-y-1.5">
              <span className="block text-xs font-extrabold">{isVi ? "Chủ đề ưu tiên" : "Focus topics"}</span>
              <div className="flex flex-wrap gap-1.5">{NICHE_CATEGORY_OPTIONS.filter((opt) => opt.id !== "ALL").map((opt) => { const cat = opt.id as NicheCategory; const active = plan.planData.focusCategories.includes(cat); return <button key={cat} type="button" onClick={() => handleToggleCategory(cat)} className={`cursor-pointer px-2.5 py-1.5 rounded-xl text-[11px] font-bold border ${active ? "bg-[#16A34A] text-white border-[#15803D]" : "bg-[#F7F4EC] dark:bg-[#223039] border-[#E7E2D7] dark:border-[#2C3D48]"}`}>{getNicheCategoryLabel(cat, language)}</button>; })}</div>
            </div>
            <div className="pt-2 flex items-center gap-2">
              <button type="button" disabled={isSaving} onClick={() => void persistPlan(plan, true)} className="cursor-pointer flex-1 py-2.5 px-4 rounded-2xl btn-gamified-green font-extrabold text-sm flex items-center justify-center gap-2 disabled:opacity-60">{isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}<span>{isSaving ? (isVi ? "Đang lưu..." : "Saving...") : (isVi ? "Lưu kế hoạch" : "Save plan")}</span></button>
              <button type="button" disabled={isSaving} onClick={() => void handleDeletePlan()} className="cursor-pointer p-2.5 rounded-2xl bg-[#F7F4EC] dark:bg-[#223039] border-2 border-[#E7E2D7] dark:border-[#2C3D48] text-[#78716C] hover:text-rose-600"><RotateCcw className="w-4 h-4" /></button>
            </div>
          </section>
          <section className="lg:col-span-7 space-y-5">
            <form onSubmit={handleAddItem} className="glass-card rounded-3xl p-5 sm:p-6 space-y-4">
              <h2 className="text-sm font-extrabold flex items-center gap-2"><Plus className="w-4 h-4 text-[#16A34A]" /><span>{isVi ? "Thêm bài học vào kế hoạch" : "Add lesson"}</span></h2>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                <div className="sm:col-span-3 space-y-1"><label htmlFor="new-item-day" className="block text-[11px] font-bold">{isVi ? "Ngày" : "Day"}</label><input id="new-item-day" type="number" min={1} max={90} value={newDay} onChange={(e) => setNewDay(Number(e.target.value) || 1)} className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#11181C] border-2 border-[#E7E2D7] dark:border-[#2C3D48] text-sm font-bold" /></div>
                <div className="sm:col-span-4 space-y-1"><label htmlFor="new-item-skill" className="block text-[11px] font-bold">{isVi ? "Kỹ năng" : "Skill"}</label><select id="new-item-skill" value={newSkill} onChange={(e) => handleSkillChange(e.target.value as StudyPlanSkillType)} className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#11181C] border-2 border-[#E7E2D7] dark:border-[#2C3D48] text-sm font-bold"><option value="reflex">{isVi ? "Phản xạ" : "Reflex"}</option><option value="vocab">{isVi ? "Từ vựng" : "Vocab"}</option><option value="listening">{isVi ? "Luyện nghe" : "Listening"}</option><option value="custom">{isVi ? "Tự học" : "Custom"}</option></select></div>
                <div className="sm:col-span-5 space-y-1"><label htmlFor="new-item-resource" className="block text-[11px] font-bold">{isVi ? "Bài học" : "Lesson"}</label>{newSkill === "custom" ? <input id="new-item-resource" type="text" value={newCustomTitle} onChange={(e) => setNewCustomTitle(e.target.value)} placeholder={isVi ? "Nhập nội dung..." : "Custom task..."} className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#11181C] border-2 border-[#E7E2D7] dark:border-[#2C3D48] text-sm font-medium" /> : <select id="new-item-resource" value={newResourceId} onChange={(e) => setNewResourceId(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#11181C] border-2 border-[#E7E2D7] dark:border-[#2C3D48] text-sm font-bold">{newSkill === "reflex" && DRILL_TOPICS.map((t) => <option key={t.id} value={t.id}>{isVi ? t.titleVi : t.titleEn}</option>)}{newSkill === "vocab" && VOCAB_DECKS.map((d) => <option key={d.id} value={d.id}>{isVi ? d.titleVi : d.titleEn}</option>)}{newSkill === "listening" && LISTENING_DECKS.map((d) => <option key={d.id} value={d.id}>{isVi ? d.titleVi : d.titleEn}</option>)}</select>}</div>
              </div>
              <button type="submit" className="cursor-pointer inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-extrabold"><Plus className="w-4 h-4" /><span>{isVi ? "Thêm vào lịch" : "Add to plan"}</span></button>
            </form>
            {groupedByDay.length === 0 ? (
              <div className="glass-card rounded-3xl p-8 text-center text-sm text-[#57534E] dark:text-[#94A3B8]">{isVi ? "Chưa có bài học nào." : "No lessons yet."}</div>
            ) : (
              <div className="space-y-4">
                {groupedByDay.map(([dayNumber, items]) => (
                  <div key={dayNumber} className="glass-card rounded-3xl p-4 sm:p-5 space-y-3">
                    <div className="flex items-center justify-between text-sm font-extrabold"><span>{isVi ? `Ngày ${dayNumber}` : `Day ${dayNumber}`}</span><span className="text-xs text-[#78716C] tabular-nums">{items.filter((i) => i.isCompleted).length}/{items.length}</span></div>
                    <div className="space-y-2">
                      {items.map((item) => {
                        const info = getItemDisplayInfo(item);
                        const SkillIcon = item.skillType === "reflex" ? Zap : item.skillType === "vocab" ? BookOpen : item.skillType === "listening" ? Headphones : FileText;
                        return (
                          <div key={item.id} className={`flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 p-3 rounded-2xl border-2 ${item.isCompleted ? "bg-[#F7FBF8] dark:bg-emerald-500/5 border-[#BBF7D0]" : "bg-white dark:bg-[#11181C] border-[#E7E2D7] dark:border-[#2C3D48]"}`}>
                            <div className="flex items-start gap-3 min-w-0 flex-1">
                              <button type="button" onClick={() => void handleToggleItemComplete(item.id)} className="cursor-pointer mt-0.5 text-[#16A34A] shrink-0">{item.isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5 text-[#A8A29E]" />}</button>
                              <div className="min-w-0 space-y-1"><span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-extrabold bg-[#F7F4EC] dark:bg-[#223039]"><SkillIcon className="w-3 h-3" />{item.skillType}</span><p className={`text-sm font-bold ${item.isCompleted ? "line-through text-[#78716C]" : ""}`}>{info.title}</p></div>
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0 ml-auto">
                              {info.href && <Link href={info.href} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#DCFCE7] dark:bg-emerald-500/15 text-[#15803D] dark:text-[#86EFAC] border border-[#86EFAC] text-xs font-extrabold"><Play className="w-3 h-3 fill-current" /><span>{isVi ? "Học ngay" : "Practice"}</span></Link>}
                              <button type="button" onClick={() => void handleRemoveItem(item.id)} className="cursor-pointer p-1.5 rounded-xl text-[#78716C] hover:text-rose-600"><Trash2 className="w-4 h-4" /></button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
};
