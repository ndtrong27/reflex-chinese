import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { APP_ID, sanitizeStudyPlan } from "@/lib/studyPlanStorage";

export async function GET() {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const { data, error } = await supabase.from("user_app_study_plans").select("user_id, app_id, title, target_level, daily_goal_minutes, plan_data, updated_at").eq("user_id", user.id).eq("app_id", APP_ID).maybeSingle();
    if (error) return NextResponse.json({ error: "Failed to load study plan" }, { status: 500 });
    return NextResponse.json({ plan: data ? sanitizeStudyPlan({ title: data.title, targetLevel: data.target_level, dailyGoalMinutes: data.daily_goal_minutes, planData: data.plan_data, updatedAt: data.updated_at }) : null });
  } catch { return NextResponse.json({ error: "Internal server error" }, { status: 500 }); }
}

export async function PUT(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const sanitized = sanitizeStudyPlan(await request.json());
    if (!sanitized) return NextResponse.json({ error: "Invalid study plan payload" }, { status: 400 });
    const { data, error } = await supabase.from("user_app_study_plans").upsert({ user_id: user.id, app_id: APP_ID, title: sanitized.title, target_level: sanitized.targetLevel, daily_goal_minutes: sanitized.dailyGoalMinutes, plan_data: sanitized.planData }, { onConflict: "user_id,app_id" }).select("user_id, app_id, title, target_level, daily_goal_minutes, plan_data, updated_at").single();
    if (error || !data) return NextResponse.json({ error: "Failed to save study plan" }, { status: 500 });
    return NextResponse.json({ plan: sanitizeStudyPlan({ title: data.title, targetLevel: data.target_level, dailyGoalMinutes: data.daily_goal_minutes, planData: data.plan_data, updatedAt: data.updated_at }) });
  } catch { return NextResponse.json({ error: "Internal server error" }, { status: 500 }); }
}

export async function DELETE() {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const { error } = await supabase.from("user_app_study_plans").delete().eq("user_id", user.id).eq("app_id", APP_ID);
    if (error) return NextResponse.json({ error: "Failed to delete study plan" }, { status: 500 });
    return NextResponse.json({ ok: true });
  } catch { return NextResponse.json({ error: "Internal server error" }, { status: 500 }); }
}
