import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/study-plan";
  const safeNext = next.startsWith("/") && !next.startsWith("//") ? next : "/study-plan";

  if (code) {
    try {
      const supabase = await createClient();
      const { error } = await supabase.auth.exchangeCodeForSession(code);
      if (!error) return NextResponse.redirect(`${origin}${safeNext}`);
    } catch {
      // Fallback redirect
    }
  }
  return NextResponse.redirect(`${origin}/study-plan?auth=error`);
}
