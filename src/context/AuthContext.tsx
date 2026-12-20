"use client";

import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from "react";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";
import { clearAllUserLocalCache } from "@/lib/learningProgressStorage";

export type AuthModalMode = "signin" | "signup";

interface AuthResult { error: string | null; needsEmailConfirmation?: boolean; }
interface AuthContextValue {
  user: User | null;
  isLoading: boolean;
  isSupabaseConfigured: boolean;
  isAuthModalOpen: boolean;
  authModalMode: AuthModalMode;
  openAuthModal: (mode?: AuthModalMode) => void;
  closeAuthModal: () => void;
  signInWithPassword: (email: string, password: string) => Promise<AuthResult>;
  signUpWithPassword: (email: string, password: string) => Promise<AuthResult>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const supabase = useMemo(() => createClient(), []);
  const isSupabaseConfigured = supabase !== null;
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(isSupabaseConfigured);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<AuthModalMode>("signin");

  useEffect(() => {
    if (!supabase) return;
    let mounted = true;
    supabase.auth.getUser().then(({ data }) => {
      if (!mounted) return;
      setUser(data.user ?? null);
      setIsLoading(false);
    }).catch(() => {
      if (!mounted) return;
      setUser(null);
      setIsLoading(false);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (!mounted) return;
      if (event === "SIGNED_OUT") clearAllUserLocalCache();
      setUser(session?.user ?? null);
      setIsLoading(false);
    });
    return () => { mounted = false; subscription.unsubscribe(); };
  }, [supabase]);

  const openAuthModal = useCallback((mode: AuthModalMode = "signin") => { setAuthModalMode(mode); setIsAuthModalOpen(true); }, []);
  const closeAuthModal = useCallback(() => setIsAuthModalOpen(false), []);

  const signInWithPassword = useCallback(async (email: string, password: string): Promise<AuthResult> => {
    if (!supabase) return { error: "Supabase chưa được cấu hình." };
    const { data, error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (error) return { error: error.message };
    setUser(data.user ?? null);
    setIsAuthModalOpen(false);
    return { error: null };
  }, [supabase]);

  const signUpWithPassword = useCallback(async (email: string, password: string): Promise<AuthResult> => {
    if (!supabase) return { error: "Supabase chưa được cấu hình." };
    const emailRedirectTo = typeof window !== "undefined" ? `${window.location.origin}/auth/callback?next=/study-plan` : undefined;
    const { data, error } = await supabase.auth.signUp({ email: email.trim(), password, options: emailRedirectTo ? { emailRedirectTo } : undefined });
    if (error) return { error: error.message };
    if (data.session?.user) { setUser(data.session.user); setIsAuthModalOpen(false); return { error: null, needsEmailConfirmation: false }; }
    return { error: null, needsEmailConfirmation: true };
  }, [supabase]);

  const signOut = useCallback(async () => {
    clearAllUserLocalCache();
    if (!supabase) { setUser(null); return; }
    await supabase.auth.signOut();
    setUser(null);
  }, [supabase]);

  const value = useMemo<AuthContextValue>(() => ({
    user, isLoading, isSupabaseConfigured, isAuthModalOpen, authModalMode,
    openAuthModal, closeAuthModal, signInWithPassword, signUpWithPassword, signOut,
  }), [user, isLoading, isSupabaseConfigured, isAuthModalOpen, authModalMode, openAuthModal, closeAuthModal, signInWithPassword, signUpWithPassword, signOut]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
