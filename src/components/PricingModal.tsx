"use client";

import React, { useState } from "react";
import { X, Check, Sparkles, ShieldCheck, Zap } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface PricingModalProps {
  isOpen: boolean;
  onClose: () => void;
  trialDaysLeft: number;
}

export const PricingModal: React.FC<PricingModalProps> = ({
  isOpen,
  onClose,
  trialDaysLeft
}) => {
  const { language, t } = useLanguage();
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("yearly");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-[#FFFDF7] dark:bg-[#1A242B] border-2 border-[#E7E2D7] dark:border-[#2C3D48] rounded-3xl p-6 sm:p-10 shadow-2xl max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="cursor-pointer absolute top-5 right-5 p-2 rounded-xl text-[#57534E] hover:text-[#1C1917] dark:text-slate-400 dark:hover:text-white bg-[#F7F4EC] dark:bg-[#223039] hover:bg-[#EFEADE] dark:hover:bg-[#2C3D48] border-2 border-[#E7E2D7] dark:border-[#2C3D48] transition-colors"
          aria-label="Đóng"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center max-w-xl mx-auto mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DCFCE7] dark:bg-emerald-500/15 border border-[#86EFAC] dark:border-emerald-400/30 text-[#15803D] dark:text-[#86EFAC] text-xs font-extrabold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span>{t.pricing.badge}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1C1917] dark:text-[#F8FAFC] tracking-tight">
            {t.pricing.title}
          </h2>
          <p className="text-sm text-[#57534E] dark:text-[#94A3B8] mt-2">
            {language === "en" ? (
              <>You have <span className="text-[#16A34A] dark:text-[#4ADE80] font-extrabold">{trialDaysLeft} days</span> remaining on your full trial. Subscribe now to lock in preferential rates!</>
            ) : (
              <>Bạn đang có <span className="text-[#16A34A] dark:text-[#4ADE80] font-extrabold">{trialDaysLeft} ngày</span> dùng thử đầy đủ tính năng. Đăng ký ngay để giữ trọn vẹn ưu đãi sau thời gian dùng thử!</>
            )}
          </p>

          {/* Billing Cycle Toggle */}
          <div className="inline-flex items-center p-1 rounded-2xl bg-[#F7F4EC] dark:bg-[#223039] border-2 border-[#E7E2D7] dark:border-[#2C3D48] mt-6">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`cursor-pointer px-4 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
                billingCycle === "monthly"
                  ? "bg-[#16A34A] text-white shadow-xs"
                  : "text-[#57534E] dark:text-[#94A3B8] hover:text-[#1C1917] dark:hover:text-white"
              }`}
            >
              {t.pricing.monthly}
            </button>
            <button
              onClick={() => setBillingCycle("yearly")}
              className={`cursor-pointer px-4 py-1.5 rounded-xl text-xs font-extrabold transition-all flex items-center gap-1.5 ${
                billingCycle === "yearly"
                  ? "bg-[#16A34A] text-white shadow-xs"
                  : "text-[#57534E] dark:text-[#94A3B8] hover:text-[#1C1917] dark:hover:text-white"
              }`}
            >
              <span>{t.pricing.yearly}</span>
              <span className="px-1.5 py-0.5 text-[10px] bg-[#F59E0B] text-white font-black rounded-full">
                -40%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-6 items-stretch">
          {/* Starter Plan */}
          <div className="glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-extrabold text-[#1C1917] dark:text-white">{t.pricing.starterTitle}</h3>
              <p className="text-xs text-[#57534E] dark:text-slate-400 mt-1">{t.pricing.starterDesc}</p>

              <div className="mt-4 mb-6">
                <span className="text-3xl font-black text-[#1C1917] dark:text-white">0đ</span>
                <span className="text-xs text-[#57534E] dark:text-slate-400"> / {language === "en" ? "lifetime" : "vĩnh viễn"}</span>
              </div>

              <ul className="space-y-3 text-xs text-[#44403C] dark:text-slate-300 font-medium">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#16A34A] shrink-0" />
                  <span>{language === "en" ? "5 reflex drills per day" : "5 lượt phản xạ mỗi ngày"}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#16A34A] shrink-0" />
                  <span>{language === "en" ? "Basic conversational modules" : "Chủ đề giao tiếp cơ bản"}</span>
                </li>
                <li className="flex items-center gap-2 text-[#A8A29E] dark:text-slate-500">
                  <X className="w-4 h-4 shrink-0" />
                  <span>{language === "en" ? "No deep Native Polish analysis" : "Không có phân tích Native Polish chuyên sâu"}</span>
                </li>
                <li className="flex items-center gap-2 text-[#A8A29E] dark:text-slate-500">
                  <X className="w-4 h-4 shrink-0" />
                  <span>{language === "en" ? "No historical latency tracking" : "Không lưu lịch sử tiến trình tốc độ phản xạ"}</span>
                </li>
              </ul>
            </div>

            <button
              onClick={onClose}
              className="cursor-pointer w-full mt-8 py-3 rounded-xl bg-[#F7F4EC] dark:bg-[#223039] hover:bg-[#EFEADE] dark:hover:bg-[#2C3D48] text-[#1C1917] dark:text-white font-bold text-xs border-2 border-[#E7E2D7] dark:border-[#2C3D48] transition-all"
            >
              {language === "en" ? "Continue with Free Version" : "Tiếp tục dùng bản Miễn phí"}
            </button>
          </div>

          {/* Pro Plan */}
          <div className="glass-navy-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden text-white">
            <div className="absolute top-0 right-0 px-3 py-1 bg-[#F59E0B] text-[#1C1917] font-black text-[10px] uppercase tracking-wider rounded-bl-xl shadow">
              {t.pricing.mostPopular}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-[#FEF08A] fill-[#FEF08A]" />
                <h3 className="text-lg font-extrabold text-white">{t.pricing.proTitle}</h3>
              </div>
              <p className="text-xs text-emerald-100 mt-1">{t.pricing.proDesc}</p>

              <div className="mt-4 mb-6">
                <span className="text-3xl font-black text-white">
                  {billingCycle === "yearly" ? "69.000đ" : "119.000đ"}
                </span>
                <span className="text-xs text-emerald-100"> / {language === "en" ? "month" : "tháng"}</span>
                {billingCycle === "yearly" && (
                  <div className="text-[11px] text-[#FEF08A] font-bold mt-0.5">
                    {language === "en" ? "Billed annually (828,000 VND/yr - Save 40%)" : "Thanh toán theo năm (828.000đ/năm - Tiết kiệm 40%)"}
                  </div>
                )}
              </div>

              <ul className="space-y-3 text-xs text-emerald-50">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FEF08A] shrink-0" />
                  <span className="font-bold text-[#FEF08A]">
                    {language === "en" ? "Unlimited" : "Không giới hạn"}
                  </span>
                  <span>{language === "en" ? " reflex drill prompts" : " số lượt phản xạ"}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FEF08A] shrink-0" />
                  <span>{language === "en" ? "All 50+ specialized topics (Tech, Sales, Interviews, Meetings)" : "Mở khóa trọn bộ 50+ chủ đề chuyên sâu (Tech, Sales, Phỏng vấn, Họp)"}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FEF08A] shrink-0" />
                  <span>{language === "en" ? "AI Native Coach deep word-level polish & translation fixes" : "AI Native Coach phân tích từng từ và chỉ ra lỗi dịch thô"}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FEF08A] shrink-0" />
                  <span>{language === "en" ? "Latency benchmark graphs & progress metrics" : "Đo lường thời gian trễ phản xạ & biểu đồ tiến bộ"}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FEF08A] shrink-0" />
                  <span>{language === "en" ? "Personal phrasebook for saved native expressions" : "Lưu ngân hàng từ vựng & cấu trúc bản xứ yêu thích"}</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 space-y-2">
              <button
                onClick={() => {
                  alert(language === "en" ? "🎉 Successfully activated your 7-Day Pro Trial! No charges will be incurred during the trial period." : "🎉 Chúc mừng bạn đã đăng ký dùng thử 7 ngày Pro thành công! Bạn sẽ không bị trừ tiền cho đến khi hết hạn dùng thử.");
                  onClose();
                }}
                className="cursor-pointer w-full py-3.5 rounded-xl btn-gamified-amber font-black text-xs flex items-center justify-center gap-1.5 min-h-[44px]"
              >
                <span>{language === "en" ? "Start 7-Day Free Trial" : "Bắt đầu 7 ngày dùng thử miễn phí"}</span>
                <Sparkles className="w-4 h-4 text-[#1C1917]" />
              </button>

              <div className="flex items-center justify-center gap-1 text-[11px] text-emerald-100">
                <ShieldCheck className="w-3.5 h-3.5 text-[#FEF08A]" />
                <span>{t.pricing.guarantee}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
