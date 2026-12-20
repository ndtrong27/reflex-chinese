import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { APP_ID } from "@/lib/studyPlanStorage";
import { sanitizeLearningProgress } from "@/lib/learningProgressStorage";

export async function GET() {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const { data, error } = await supabase.from("user_app_learning_progress").select("user_id, app_id, stats, history, best_times, vocab_progress, listening_progress, preferences, updated_at").eq("user_id", user.id).eq("app_id", APP_ID).maybeSingle();
    if (error) return NextResponse.json({ error: "Failed to load learning progress" }, { status: 500 });
    return NextResponse.json({ progress: data ? sanitizeLearningProgress({ stats: data.stats, history: data.history, bestTimes: data.best_times, vocabProgress: data.vocab_progress, listeningProgress: data.listening_progress, preferences: data.preferences, updatedAt: data.updated_at }) : null });
  } catch { return NextResponse.json({ error: "Internal server error" }, { status: 500 }); }
}

export async function PUT(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const sanitized = sanitizeLearningProgress(await request.json());
    const { data, error } = await supabase.from("user_app_learning_progress").upsert({ user_id: user.id, app_id: APP_ID, stats: sanitized.stats, history: sanitized.history, best_times: sanitized.bestTimes, vocab_progress: sanitized.vocabProgress, listening_progress: sanitized.listeningProgress, preferences: sanitized.preferences }, { onConflict: "user_id,app_id" }).select("user_id, app_id, stats, history, best_times, vocab_progress, listening_progress, preferences, updated_at").single();
    if (error || !data) return NextResponse.json({ error: "Failed to save learning progress" }, { status: 500 });
    return NextResponse.json({ progress: sanitizeLearningProgress({ stats: data.stats, history: data.history, bestTimes: data.best_times, vocabProgress: data.vocab_progress, listeningProgress: data.listening_progress, preferences: data.preferences, updatedAt: data.updated_at }) });
  } catch { return NextResponse.json({ error: "Internal server error" }, { status: 500 }); }
}
