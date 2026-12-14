import { NextResponse } from "next/server";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://reflex-chinese.vercel.app";
const RECIPIENT_EMAIL = process.env.FEEDBACK_RECIPIENT_EMAIL || "trongtrobui@gmail.com";
const N8N_FEEDBACK_WEBHOOK =
  process.env.N8N_FEEDBACK_WEBHOOK_URL ||
  "https://taochon8n.app.n8n.cloud/webhook/reflex-chinese-feedback";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      userName = "Người dùng ẩn danh",
      userEmail = "",
      rating = 5,
      category = "Góp ý tính năng",
      message = "",
      pageUrl = SITE_URL,
    } = body;

    if (!message || String(message).trim().length < 3) {
      return NextResponse.json(
        { error: "Vui lòng nhập nội dung góp ý (tối thiểu 3 ký tự)." },
        { status: 400 }
      );
    }

    const feedbackId = `KR-FB-${Date.now().toString().slice(-6)}`;
    const createdAtFormatted = new Date().toLocaleString("vi-VN", {
      timeZone: "Asia/Ho_Chi_Minh",
    });

    const payload = {
      app: "ReflexChinese",
      feedbackId,
      userName: String(userName).trim() || "Người dùng ẩn danh",
      userEmail: String(userEmail).trim() || "Không để lại email",
      rating: String(rating),
      category: String(category),
      message: String(message).trim(),
      pageUrl: String(pageUrl),
      recipientEmail: RECIPIENT_EMAIL,
      createdAtFormatted,
    };

    const n8nPromise = fetch(N8N_FEEDBACK_WEBHOOK, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).catch(() => null);

    const emailPromise = fetch(`https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: SITE_URL,
        Referer: `${SITE_URL}/`,
      },
      body: JSON.stringify({
        _subject: `[ReflexChinese] Góp ý mới (${payload.feedbackId}) - ${payload.category}`,
        _template: "table",
        _captcha: "false",
        "Ứng Dụng": "ReflexChinese",
        "Mã Góp Ý": payload.feedbackId,
        "Người Gửi": payload.userName,
        "Email Phản Hồi": payload.userEmail,
        "Đánh Giá": `${payload.rating}/5 sao`,
        "Phân Loại": payload.category,
        "Nội Dung Góp Ý": payload.message,
        "Trang Gửi": payload.pageUrl,
        "Thời Gian": payload.createdAtFormatted,
      }),
    }).catch(() => null);

    await Promise.all([n8nPromise, emailPromise]);

    return NextResponse.json({
      success: true,
      feedbackId,
      recipientEmail: RECIPIENT_EMAIL,
    });
  } catch {
    return NextResponse.json(
      { error: "Không thể gửi góp ý lúc này. Vui lòng thử lại sau." },
      { status: 500 }
    );
  }
}
