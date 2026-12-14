"use client";

import React, { useState, useId } from "react";
import { usePathname } from "next/navigation";
import {
  MessageSquarePlus,
  X,
  Send,
  Star,
  CheckCircle2,
  Sparkles,
  Loader2,
  Mail,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function FeedbackWidget() {
  const { t } = useLanguage();
  const fw = t.feedbackWidget;
  const pathname = usePathname();
  const isRootRoute = pathname === "/";

  const [isOpen, setIsOpen] = useState(false);
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [rating, setRating] = useState<number>(5);
  const [category, setCategory] = useState("Góp ý tính năng");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const emailId = useId();
  const emailHintId = useId();
  const emailErrorId = useId();
  const messageId = useId();
  const messageHintId = useId();
  const messageErrorId = useId();

  const syncAriaInvalid = (
    e:
      | React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
      | React.FormEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const el = e.currentTarget;
    const isValid = el.checkValidity();
    el.classList.toggle("user-invalid-fallback", !isValid && el.value.length > 0);
    el.classList.toggle("user-valid-fallback", isValid && el.value.length > 0);
    el.setAttribute(
      "aria-invalid",
      !isValid && el.value.length > 0 ? "true" : "false"
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!message.trim() || message.trim().length < 3) {
      setErrorMsg(fw.minCharsError);
      return;
    }

    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userName: userName.trim() || fw.anonymousUser,
          userEmail: userEmail.trim(),
          rating,
          category,
          message: message.trim(),
          pageUrl: typeof window !== "undefined" ? window.location.href : "",
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || fw.genericError);
      }

      setSubmittedId(data.feedbackId || "FB-OK");
      setMessage("");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : fw.genericError);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedId(null);
    setErrorMsg(null);
    setMessage("");
  };

  return (
    <div
      className={`fixed ${
        isRootRoute
          ? "bottom-16 right-4 sm:bottom-[68px] sm:right-6"
          : "bottom-5 right-5"
      } z-50 flex flex-col items-end`}
    >
      {/* Messenger Feedback Box */}
      {isOpen && (
        <div
          role="dialog"
          aria-label={fw.dialogAria}
          className="mb-3 w-[calc(100vw-2.5rem)] sm:w-[370px] rounded-2xl overflow-hidden shadow-2xl border-2 border-[#E7E2D7] dark:border-[#2C3D48] bg-[#FFFDF7] dark:bg-[#1A242B] text-[#1C1917] dark:text-[#F8FAFC] transition-all duration-200"
        >
          {/* Header */}
          <div className="bg-[#16A34A] px-4 py-3.5 text-white flex items-center justify-between border-b-2 border-[#15803D]">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-white/15 border border-white/30 flex items-center justify-center text-[#FEF08A]">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-extrabold leading-tight text-white">
                  {fw.title}
                </h3>
                <p className="text-[11px] text-emerald-50 flex items-center gap-1">
                  <Mail className="w-3 h-3 text-[#FEF08A]" />
                  <span>{fw.subtitle}</span>
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label={fw.closeAria}
              className="w-7 h-7 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-4 max-h-[75vh] overflow-y-auto">
            {submittedId ? (
              <div className="py-6 text-center space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h4 className="text-base font-bold text-[#0b192c] dark:text-white">
                  {fw.thankYouTitle}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {fw.thankYouDescPrefix}{" "}
                  <span className="font-bold text-[#8c6d1f] dark:text-[#d4af37]">
                    {submittedId}
                  </span>{" "}
                  {fw.thankYouDescSuffix}
                </p>
                <div className="pt-2 flex justify-center gap-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                  >
                    {fw.sendAnotherBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-[#0b192c] dark:bg-[#d4af37] text-white dark:text-[#0b192c] hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    {fw.closeBtn}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                {/* Star Rating */}
                <div>
                  <label className="block text-xs font-bold text-[#0b192c] dark:text-slate-200 mb-1.5">
                    {fw.ratingLabel}
                  </label>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        aria-label={fw.starAria.replace("{star}", String(star))}
                        className="p-1 rounded-lg hover:scale-110 transition-transform cursor-pointer"
                      >
                        <Star
                          className={`w-5 h-5 ${
                            star <= rating
                              ? "fill-[#d4af37] text-[#d4af37]"
                              : "text-slate-300 dark:text-slate-600"
                          }`}
                        />
                      </button>
                    ))}
                    <span className="ml-1 text-xs font-semibold text-[#8c6d1f] dark:text-[#d4af37]">
                      {rating}/5 {fw.starsUnit}
                    </span>
                  </div>
                </div>

                {/* Category */}
                <div>
                  <label
                    htmlFor="feedback-category"
                    className="block text-xs font-bold text-[#0b192c] dark:text-slate-200 mb-1"
                  >
                    {fw.categoryLabel}
                  </label>
                  <select
                    id="feedback-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-white/10 text-[#0f172a] dark:text-white focus:outline-none focus:border-[#d4af37]"
                  >
                    <option value="Góp ý tính năng">{fw.catFeature}</option>
                    <option value="Chất lượng chấm điểm AI">{fw.catAiCoach}</option>
                    <option value="Báo lỗi giao diện / âm thanh">{fw.catBug}</option>
                    <option value="Góp ý chung">{fw.catGeneral}</option>
                  </select>
                </div>

                {/* Name & Email row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label
                      htmlFor="feedback-name"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
                    >
                      {fw.nameLabel}
                    </label>
                    <input
                      id="feedback-name"
                      type="text"
                      name="name"
                      autoComplete="name"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      placeholder={fw.namePlaceholder}
                      className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-white/10 text-[#0f172a] dark:text-white focus:outline-none focus:border-[#d4af37]"
                    />
                  </div>

                  <div className="feedback-field">
                    <label
                      htmlFor={emailId}
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      {fw.emailLabel}
                    </label>
                    <span
                      id={emailHintId}
                      className="block text-[10px] text-slate-400 mb-0.5"
                    >
                      {fw.emailHint}
                    </span>
                    <input
                      id={emailId}
                      type="email"
                      name="email"
                      autoComplete="email"
                      value={userEmail}
                      onChange={(e) => setUserEmail(e.target.value)}
                      onBlur={syncAriaInvalid}
                      onInput={syncAriaInvalid}
                      aria-describedby={emailHintId}
                      aria-errormessage={emailErrorId}
                      placeholder={fw.emailPlaceholder}
                      className="feedback-input w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-white/10 text-[#0f172a] dark:text-white focus:outline-none focus:border-[#d4af37]"
                    />
                    <div id={emailErrorId} className="error-msg">
                      <span aria-hidden="true">❌ </span>
                      {fw.emailError}
                    </div>
                  </div>
                </div>

                {/* Message */}
                <div className="feedback-field">
                  <label
                    htmlFor={messageId}
                    className="block text-xs font-bold text-[#0b192c] dark:text-slate-200"
                  >
                    {fw.messageLabel} <span className="text-rose-500">*</span>
                  </label>
                  <span
                    id={messageHintId}
                    className="block text-[10px] text-slate-400 mb-1"
                  >
                    {fw.messageHint}
                  </span>
                  <textarea
                    id={messageId}
                    name="message"
                    required
                    minLength={5}
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onBlur={syncAriaInvalid}
                    onInput={syncAriaInvalid}
                    aria-describedby={messageHintId}
                    aria-errormessage={messageErrorId}
                    placeholder={fw.messagePlaceholder}
                    className="feedback-input w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-white/10 text-[#0f172a] dark:text-white focus:outline-none focus:border-[#d4af37] resize-none"
                  />
                  <div id={messageErrorId} className="error-msg">
                    <span aria-hidden="true">❌ </span>
                    {fw.messageError}
                  </div>
                </div>

                {errorMsg && (
                  <p className="text-xs text-rose-600 dark:text-rose-400 font-medium">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-extrabold btn-gamified-green flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>{fw.submittingBtn}</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>{fw.submitBtn}</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={fw.triggerAria}
        className="group flex items-center gap-2 px-3.5 sm:px-4 py-2.5 rounded-full btn-gamified-green shadow-lg cursor-pointer"
      >
        <div className="relative flex items-center justify-center">
          <MessageSquarePlus className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
          <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#FEF08A]" />
        </div>
        <span className="text-xs font-extrabold tracking-tight">
          {fw.triggerBtn}
        </span>
      </button>
    </div>
  );
}
