import { NextResponse } from "next/server";
import { analyzeReflexResponse, AnalysisInput } from "@/lib/aiCoach";

export async function POST(req: Request) {
  try {
    const body: AnalysisInput = await req.json();

    if (!body || !body.scenario) {
      return NextResponse.json({ error: "Thiếu dữ liệu tình huống (scenario)" }, { status: 400 });
    }

    const result = await analyzeReflexResponse(body);
    return NextResponse.json(result);
  } catch (error) {
    console.error("Error analyzing reflex:", error);
    return NextResponse.json({ error: "Lỗi trong quá trình phân tích" }, { status: 500 });
  }
}
