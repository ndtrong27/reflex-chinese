"use client";

import React, { useState, useEffect } from "react";
import { X, Mail, Lock, LogIn, UserPlus, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { useAuth, type AuthModalMode } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";

export const AuthModal: React.FC = () => {
  const { isAuthModalOpen, authModalMode } = useAuth();
  if (!isAuthModalOpen) return null;
  return <AuthModalContent key={authModalMode} initialMode={authModalMode} />;
};

const AuthModalContent: React.FC<{ initialMode: AuthModalMode }> = ({ initialMode }) => {
  const { closeAuthModal, signInWithPassword, signUpWithPassword } = useAuth();
  const { language } = useLanguage();
  const isVi = language === "vi";
  const [mode, setMode] = useState<AuthModalMode>(initialMode);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => { if (e.key === "Escape") closeAuthModal(); };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [closeAuthModal]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null); setInfoMsg(null);
    if (password.length < 6) {
      setErrorMsg(isVi ? "Mật khẩu cần tối thiểu 6 ký tự." : "Password must be at least 6 characters.");
      return;
    }
    setSubmitting(true);
    try {
      if (mode === "signin") {
        const res = await signInWithPassword(email, password);
        if (res.error) setErrorMsg(res.error);
        else setPassword("");
      } else {
        const res = await signUpWithPassword(email, password);
        if (res.error) setErrorMsg(res.error);
        else if (res.needsEmailConfirmation) {
          setInfoMsg(isVi ? "Đăng ký thành công! Vui lòng kiểm tra email để xác nhận." : "Account created! Please check your email to confirm.");
          setPassword("");
        } else setPassword("");
      }
    } finally { setSubmitting(false); }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm" role="dialog" aria-modal="true" onClick={(e) => { if (e.target === e.currentTarget) closeAuthModal(); }}>
      <div className="w-full max-w-md rounded-3xl bg-[#FFFDF7] dark:bg-[#1A242B] border-2 border-[#E7E2D7] dark:border-[#2C3D48] p-6 shadow-2xl text-[#1C1917] dark:text-[#F8FAFC]">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <h2 className="text-lg font-extrabold tracking-tight">{mode === "signin" ? (isVi ? "Đăng nhập để lưu tiến độ học" : "Sign in to save progress") : (isVi ? "Tạo tài khoản mới" : "Create account")}</h2>
            <p className="text-xs text-[#57534E] dark:text-[#94A3B8] mt-1 font-medium">{isVi ? "Dùng chung 1 tài khoản cho toàn bộ hệ thống Reflex." : "One account syncs across all Reflex apps."}</p>
          </div>
          <button type="button" onClick={closeAuthModal} aria-label="Close" className="cursor-pointer p-1.5 rounded-xl bg-[#F7F4EC] dark:bg-[#223039] border-2 border-[#E7E2D7] dark:border-[#2C3D48] text-[#57534E]"><X className="w-4 h-4" /></button>
        </div>
        <div className="grid grid-cols-2 p-1 rounded-2xl bg-[#F7F4EC] dark:bg-[#223039] border-2 border-[#E7E2D7] dark:border-[#2C3D48] mb-5 text-xs font-extrabold">
          <button type="button" onClick={() => { setMode("signin"); setErrorMsg(null); setInfoMsg(null); }} className={`cursor-pointer py-2 rounded-xl flex items-center justify-center gap-1.5 ${mode === "signin" ? "bg-[#16A34A] text-white shadow-xs" : "text-[#57534E] dark:text-[#94A3B8]"}`}><LogIn className="w-3.5 h-3.5" /><span>{isVi ? "Đăng nhập" : "Sign in"}</span></button>
          <button type="button" onClick={() => { setMode("signup"); setErrorMsg(null); setInfoMsg(null); }} className={`cursor-pointer py-2 rounded-xl flex items-center justify-center gap-1.5 ${mode === "signup" ? "bg-[#16A34A] text-white shadow-xs" : "text-[#57534E] dark:text-[#94A3B8]"}`}><UserPlus className="w-3.5 h-3.5" /><span>{isVi ? "Đăng ký" : "Sign up"}</span></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="auth-email" className="block text-xs font-extrabold">Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input id="auth-email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white dark:bg-[#11181C] border-2 border-[#E7E2D7] dark:border-[#2C3D48] focus:border-[#16A34A] focus:outline-none text-sm font-medium" />
            </div>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="auth-password" className="block text-xs font-extrabold">{isVi ? "Mật khẩu" : "Password"}</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input id="auth-password" type="password" required minLength={6} autoComplete={mode === "signin" ? "current-password" : "new-password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder={isVi ? "Tối thiểu 6 ký tự" : "At least 6 characters"} className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white dark:bg-[#11181C] border-2 border-[#E7E2D7] dark:border-[#2C3D48] focus:border-[#16A34A] focus:outline-none text-sm font-medium" />
            </div>
          </div>
          {errorMsg && <div className="flex items-start gap-2 p-3 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 text-xs font-semibold text-rose-700 dark:text-rose-300"><AlertCircle className="w-4 h-4 shrink-0 mt-0.5" /><span>{errorMsg}</span></div>}
          {infoMsg && <div className="flex items-start gap-2 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 text-xs font-semibold text-emerald-700 dark:text-emerald-300"><CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" /><span>{infoMsg}</span></div>}
          <button type="submit" disabled={submitting} className="cursor-pointer w-full py-3 px-4 rounded-2xl btn-gamified-green font-extrabold text-sm flex items-center justify-center gap-2 disabled:opacity-60">
            {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : mode === "signin" ? <LogIn className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
            <span>{mode === "signin" ? (isVi ? "Đăng nhập" : "Sign in") : (isVi ? "Tạo tài khoản" : "Create account")}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
