import React, { useState, useEffect } from "react";
import {
  X,
  Flame,
  Zap,
  CheckCircle2,
  TrendingUp,
  Trophy,
  ThumbsUp,
  ThumbsDown,
  Download,
  Sparkles,
  AlertCircle
} from "lucide-react";
import { UserStats, SessionResult, AiFeedbackEntry } from "@/types/drill";
import { useLanguage } from "@/context/LanguageContext";

interface StatsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  stats: UserStats;
  history: SessionResult[];
}

export const StatsDrawer: React.FC<StatsDrawerProps> = ({
  isOpen,
  onClose,
  stats,
  history
}) => {
  const { language, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<"stats" | "ai-feedback">("stats");
  const [feedbackList, setFeedbackList] = useState<AiFeedbackEntry[]>([]);

  useEffect(() => {
    if (typeof window !== "undefined" && isOpen) {
      try {
        const saved = JSON.parse(localStorage.getItem("reflex_ai_feedback") || "[]");
        setFeedbackList(saved);
      } catch {
        // Fallback
      }
    }
  }, [isOpen]);

  const handleExportEvals = () => {
    if (typeof window === "undefined" || feedbackList.length === 0) {
      alert(language === "en" ? "No evaluation data to export yet." : "Chưa có dữ liệu đánh giá nào để xuất. Hãy thử chấm điểm các câu trả lời trong bài tập!");
      return;
    }

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(feedbackList, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `ai-evals-dataset-${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/55 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-md h-full bg-[#FFFDF7] dark:bg-[#1A242B] border-l-2 border-[#E7E2D7] dark:border-[#2C3D48] p-6 flex flex-col justify-between overflow-y-auto text-[#1C1917] dark:text-[#F8FAFC] shadow-2xl">
        <div>
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b-2 border-[#E7E2D7] dark:border-[#2C3D48] mb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#DCFCE7] dark:bg-emerald-500/20 text-[#16A34A] dark:text-[#4ADE80] border border-[#86EFAC] dark:border-emerald-400/30 flex items-center justify-center">
                <Trophy className="w-4 h-4" />
              </div>
              <h3 className="text-base font-extrabold text-[#1C1917] dark:text-[#F8FAFC]">{t.stats.title}</h3>
            </div>
            <button
              onClick={onClose}
              className="cursor-pointer p-1.5 rounded-xl text-[#57534E] hover:text-[#1C1917] dark:text-slate-400 dark:hover:text-white bg-[#F7F4EC] dark:bg-[#223039] hover:bg-[#EFEADE] dark:hover:bg-[#2C3D48] border-2 border-[#E7E2D7] dark:border-[#2C3D48] transition-colors"
              aria-label="Đóng bảng thống kê"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="grid grid-cols-2 p-1 rounded-2xl bg-[#F7F4EC] dark:bg-[#223039] border-2 border-[#E7E2D7] dark:border-[#2C3D48] mb-6 text-xs font-extrabold">
            <button
              type="button"
              onClick={() => setActiveTab("stats")}
              className={`cursor-pointer py-2 rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                activeTab === "stats"
                  ? "bg-[#16A34A] text-white shadow-xs"
                  : "text-[#57534E] dark:text-[#94A3B8] hover:text-[#1C1917] dark:hover:text-white"
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span>{t.stats.tabHistory}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("ai-feedback")}
              className={`cursor-pointer py-2 rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                activeTab === "ai-feedback"
                  ? "bg-[#16A34A] text-white shadow-xs"
                  : "text-[#57534E] dark:text-[#94A3B8] hover:text-[#1C1917] dark:hover:text-white"
              }`}
            >
              <Sparkles className={`w-3.5 h-3.5 ${activeTab === "ai-feedback" ? "text-[#FEF08A]" : "text-[#F59E0B]"}`} />
              <span>{t.stats.tabFeedback} ({feedbackList.length})</span>
            </button>
          </div>

          {/* TAB 1: General Stats */}
          {activeTab === "stats" && (
            <div className="space-y-6">
              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white dark:bg-[#223039] p-4 rounded-2xl border-2 border-[#E7E2D7] dark:border-[#2C3D48]">
                  <div className="flex items-center gap-1.5 text-xs text-[#D97706] dark:text-[#FBBF24] font-bold mb-1">
                    <Flame className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
                    <span>{t.stats.streakDays}</span>
                  </div>
                  <div className="text-2xl font-black text-[#1C1917] dark:text-white">{stats.streakDays} {language === "en" ? "days" : "ngày"}</div>
                </div>

                <div className="bg-white dark:bg-[#223039] p-4 rounded-2xl border-2 border-[#E7E2D7] dark:border-[#2C3D48]">
                  <div className="flex items-center gap-1.5 text-xs text-[#0284C7] dark:text-[#38BDF8] font-bold mb-1">
                    <Zap className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
                    <span>{t.stats.avgReaction}</span>
                  </div>
                  <div className="text-2xl font-black text-[#1C1917] dark:text-white font-mono">
                    {stats.avgReactionTimeSeconds.toFixed(1)}s
                  </div>
                </div>

                <div className="bg-white dark:bg-[#223039] p-4 rounded-2xl border-2 border-[#E7E2D7] dark:border-[#2C3D48]">
                  <div className="flex items-center gap-1.5 text-xs text-[#16A34A] dark:text-[#4ADE80] font-bold mb-1">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{t.stats.totalQuestions}</span>
                  </div>
                  <div className="text-2xl font-black text-[#1C1917] dark:text-white">{stats.totalQuestionsAnswered}</div>
                </div>

                <div className="bg-white dark:bg-[#223039] p-4 rounded-2xl border-2 border-[#E7E2D7] dark:border-[#2C3D48]">
                  <div className="flex items-center gap-1.5 text-xs text-[#57534E] dark:text-slate-400 font-bold mb-1">
                    <TrendingUp className="w-4 h-4 text-[#16A34A]" />
                    <span>{t.stats.totalSessions}</span>
                  </div>
                  <div className="text-2xl font-black text-[#1C1917] dark:text-white">{stats.totalSessionsCompleted}</div>
                </div>
              </div>

              {/* Speed Goal */}
              <div className="p-4 rounded-2xl glass-navy-card text-white">
                <h4 className="text-xs font-extrabold text-[#FEF08A] uppercase tracking-wider mb-1 flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 fill-[#FEF08A]" />
                  <span>{t.stats.speedGoalTitle}</span>
                </h4>
                <p className="text-xs text-emerald-50 leading-relaxed">
                  {t.stats.speedGoalSub}
                </p>
              </div>

              {/* History */}
              <div>
                <h4 className="text-xs font-extrabold text-[#57534E] dark:text-[#94A3B8] uppercase tracking-wider mb-3">
                  {language === "en" ? "Recent Practice Sessions" : "Lịch sử các phiên gần đây"}
                </h4>

                {history.length === 0 ? (
                  <p className="text-xs text-[#78716C] italic py-4 text-center">
                    {t.stats.emptyHistory}
                  </p>
                ) : (
                  <div className="space-y-2">
                    {history.slice(0, 5).map((session, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-2xl bg-white dark:bg-[#223039] border-2 border-[#E7E2D7] dark:border-[#2C3D48] flex items-center justify-between text-xs hover:border-[#86EFAC] transition-colors"
                      >
                        <div>
                          <div className="font-extrabold text-[#1C1917] dark:text-white">{session.topicTitle}</div>
                          <div className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">{session.completedAt}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-[#D97706] dark:text-[#FBBF24] font-mono tabular-nums inline-flex items-center gap-1">
                            <Zap className="w-3 h-3 text-[#F59E0B] fill-[#F59E0B]" />
                            <span>{session.avgReactionTimeSeconds.toFixed(1)}s</span>
                          </div>
                          <div className="text-[11px] text-[#16A34A] dark:text-[#4ADE80] font-extrabold">
                            {session.totalScore}/100 {language === "en" ? "pts" : "đ"}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: AI Evals & Feedback Loop */}
          {activeTab === "ai-feedback" && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-white dark:bg-[#223039] border-2 border-[#E7E2D7] dark:border-[#2C3D48] text-xs text-[#44403C] dark:text-slate-300 space-y-2">
                <div className="font-extrabold text-[#1C1917] dark:text-white flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#F59E0B]" />
                  <span>{language === "en" ? "AI Training Dataset (Human-in-the-Loop)" : "Dữ Liệu Huấn Luyện AI (Human-in-the-Loop)"}</span>
                </div>
                <p className="text-[#57534E] dark:text-slate-400 leading-relaxed">
                  {language === "en"
                    ? "Every time you rate with 👍 or 👎, the system captures your phrase and feedback to refine the AI's authentic phrasing."
                    : "Mỗi lần bạn bấm nút 👍 hoặc 👎, hệ thống sẽ lưu lại câu nói và mẫu chuẩn của bạn để cải thiện độ sắc sảo cho AI."}
                </p>
                <button
                  type="button"
                  onClick={handleExportEvals}
                  className="cursor-pointer mt-1 w-full py-2.5 px-3 rounded-xl btn-gamified-green text-xs font-extrabold flex items-center justify-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{language === "en" ? "Export Evals Dataset (.json)" : "Xuất bộ dữ liệu Evals (.json)"}</span>
                </button>
              </div>

              {/* Feedback History List */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-extrabold text-[#57534E] dark:text-slate-400 uppercase tracking-wider">
                  {language === "en" ? `Your Rated Responses (${feedbackList.length})` : `Các câu đã được bạn đánh giá (${feedbackList.length})`}
                </h4>

                {feedbackList.length === 0 ? (
                  <div className="p-6 text-center rounded-2xl bg-white dark:bg-[#223039] border-2 border-[#E7E2D7] dark:border-[#2C3D48] text-[#78716C] dark:text-slate-400 text-xs space-y-2">
                    <AlertCircle className="w-6 h-6 text-[#A8A29E] mx-auto" />
                    <p>{t.stats.emptyFeedback}</p>
                  </div>
                ) : (
                  feedbackList.map((item) => (
                    <div
                      key={item.id}
                      className="p-3.5 rounded-2xl bg-white dark:bg-[#223039] border-2 border-[#E7E2D7] dark:border-[#2C3D48] text-xs space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`flex items-center gap-1 font-bold text-[11px] px-2 py-0.5 rounded-full border ${
                            item.rating === "helpful"
                              ? "bg-[#DCFCE7] dark:bg-emerald-950/50 text-[#15803D] dark:text-emerald-300 border-[#86EFAC] dark:border-emerald-800"
                              : "bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800"
                          }`}
                        >
                          {item.rating === "helpful" ? (
                            <>
                              <ThumbsUp className="w-3 h-3" />
                              <span>{t.stats.helpfulTag}</span>
                            </>
                          ) : (
                            <>
                              <ThumbsDown className="w-3 h-3" />
                              <span>{t.stats.unhelpfulTag}</span>
                            </>
                          )}
                        </span>
                        <span className="text-[10px] text-[#78716C] dark:text-slate-400 font-mono">{item.createdAt}</span>
                      </div>

                      <div className="text-[#44403C] dark:text-slate-300">
                        <span className="text-[#78716C] dark:text-slate-400">{language === "en" ? "User response: " : "Người dùng nói: "}</span>
                        <span className="font-bold text-[#1C1917] dark:text-white italic">"{item.userAnswer}"</span>
                        <span className="text-[#78716C] dark:text-slate-400 ml-1">({item.aiScore}đ - {item.aiLabel})</span>
                      </div>

                      {item.reasonTag && (
                        <div className="text-[11px] text-[#92400E] dark:text-amber-300 bg-[#FEF3C7] dark:bg-amber-950/40 px-2.5 py-1.5 rounded-xl border border-[#FDE68A] dark:border-amber-800">
                          <span className="font-bold">{language === "en" ? "Issue: " : "Vấn đề: "}</span>
                          <span>{item.reasonTag}</span>
                        </div>
                      )}

                      {item.userCorrection && (
                        <div className="text-[11px] text-[#15803D] dark:text-emerald-300 bg-[#DCFCE7] dark:bg-emerald-950/40 px-2.5 py-1.5 rounded-xl border border-[#86EFAC] dark:border-emerald-800">
                          <span className="font-bold">{language === "en" ? "Your suggestion: " : "Gợi ý từ bạn: "}</span>
                          <span>"{item.userCorrection}"</span>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="pt-4 border-t-2 border-[#E7E2D7] dark:border-[#2C3D48] text-center">
          <p className="text-[11px] text-[#78716C] dark:text-slate-400">
            {language === "en" ? "Data is automatically synchronized on your device." : "Dữ liệu được tự động đồng bộ trên thiết bị của bạn."}
          </p>
        </div>
      </div>
    </div>
  );
};
