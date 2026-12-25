import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Noto_Sans_SC, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID || "";
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://reflexchinese.vercel.app";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const notoSansSc = Noto_Sans_SC({
  variable: "--font-noto-sc",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "ReflexChinese | Luyện Phản Xạ, Từ Vựng & Nghe Tiếng Trung Chuẩn HSK 1–6",
  description:
    "Ứng dụng luyện Tiếng Trung toàn diện: Phản xạ nói dưới áp lực đếm ngược (6s–15s) chuẩn HSK 1–6, Từ vựng kèm Pinyin & Hán-Việt, Luyện nghe Dictation 2 giọng bản xứ.",
  keywords: [
    "ReflexChinese",
    "luyện phản xạ tiếng trung",
    "học tiếng trung giao tiếp",
    "luyện nói tiếng trung HSK",
    "tiếng trung công sở",
    "biến điệu tiếng trung",
    "luyện nghe tiếng trung dictation",
  ],
  authors: [{ name: "ReflexChinese Team" }],
  verification: {
    google: "4g02FR38vjUnDzmUzK5Gz_rfXYgVomOHMHNYmazRYJo",
  },
  openGraph: {
    title: "ReflexChinese | Luyện Phản Xạ, Từ Vựng & Nghe Tiếng Trung Chuẩn HSK 1–6",
    description:
      "Xóa bỏ thói quen dịch nhẩm trong đầu. Luyện Phản xạ nói tiếng Trung, Từ vựng Pinyin/Hán-Việt và Nghe Dictation theo chuẩn HSK 1–6.",
    images: [
      {
        url: "/cover.jpg",
        width: 1200,
        height: 630,
        alt: "ReflexChinese — All-in-One Chinese Reflex Training",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ReflexChinese | Luyện Phản Xạ Tiếng Trung Chuẩn HSK 1–6",
    description:
      "Luyện Phản xạ nói tiếng Trung, Từ vựng Pinyin/Hán-Việt & Luyện nghe Dictation theo chuẩn HSK.",
    images: ["/cover.jpg"],
  },
};

import { ThemeProvider } from "@/context/ThemeContext";
import { LanguageProvider } from "@/context/LanguageContext";
import { AuthProvider } from "@/context/AuthContext";
import { AuthModal } from "@/components/AuthModal";
import { FeedbackWidget } from "@/components/FeedbackWidget";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="vi"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${notoSansSc.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head suppressHydrationWarning>
        <meta name="color-scheme" content="light dark" />
        {GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_MEASUREMENT_ID}');
              `}
            </Script>
          </>
        )}
      </head>
      <body className="min-h-full flex flex-col bg-[#FFFBF7] dark:bg-[#171214] text-[#1C1917] dark:text-[#F8FAFC] transition-colors duration-300">
        <script
          id="theme-initializer"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var theme = localStorage.getItem('reflex_zh_theme') || 'light';
                if (theme === 'dark') {
                  document.documentElement.classList.add('dark');
                  document.documentElement.setAttribute('data-theme', 'dark');
                } else {
                  document.documentElement.classList.remove('dark');
                  document.documentElement.setAttribute('data-theme', 'light');
                }
                var lang = localStorage.getItem('reflex_zh_language') || 'vi';
                document.documentElement.setAttribute('lang', lang);
              } catch (e) {}
            `,
          }}
        />
        <ThemeProvider>
          <LanguageProvider>
            <AuthProvider>
              {children}
              <AuthModal />
              <FeedbackWidget />
            </AuthProvider>
          </LanguageProvider>
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
