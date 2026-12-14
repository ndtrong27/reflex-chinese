import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";

const blogDirectory = path.join(process.cwd(), "content", "blog");

export interface BlogPost {
  slug: string;
  title: string;
  titleEn?: string;
  titleKo?: string;
  titleJa?: string;
  seoTitle: string;
  description: string;
  category: string;
  topicId: string;
  readingTime: string;
  date: string;
  dateFormatted: string;
  coverImage: string;
  coverAlt: string;
  excerpt: string;
  excerptEn?: string;
  excerptKo?: string;
  excerptJa?: string;
  ctaHeading: string;
  ctaHeadingEn?: string;
  ctaHeadingKo?: string;
  ctaHeadingJa?: string;
  ctaSubheading: string;
  ctaSubheadingEn?: string;
  ctaSubheadingKo?: string;
  ctaSubheadingJa?: string;
  ctaButtonText: string;
  ctaButtonTextEn?: string;
  ctaButtonTextKo?: string;
  ctaButtonTextJa?: string;
  contentHtml: string;
  contentHtmlEn?: string;
  contentHtmlKo?: string;
  contentHtmlJa?: string;
}

function splitMultilingualMarkdown(rawContent: string): {
  vi: string;
  en?: string;
  ko?: string;
  ja?: string;
} {
  const sections: { vi: string; en?: string; ko?: string; ja?: string } = {
    vi: rawContent,
  };

  const markerRegex = /<!--\s*LANG:(VI|EN|KO|JA)\s*-->/gi;
  const matches = Array.from(rawContent.matchAll(markerRegex));
  if (matches.length === 0) {
    return sections;
  }

  const firstMarkerIndex = matches[0].index ?? 0;
  if (firstMarkerIndex > 0) {
    sections.vi = rawContent.slice(0, firstMarkerIndex).trim();
  }

  for (let i = 0; i < matches.length; i++) {
    const langCode = matches[i][1].toLowerCase() as "vi" | "en" | "ko" | "ja";
    const startIdx = (matches[i].index ?? 0) + matches[i][0].length;
    const endIdx =
      i + 1 < matches.length ? (matches[i + 1].index ?? rawContent.length) : rawContent.length;
    const chunk = rawContent.slice(startIdx, endIdx).trim();
    if (chunk) {
      sections[langCode] = chunk;
    }
  }

  return sections;
}

export function getAllPosts(): BlogPost[] {
  if (!fs.existsSync(blogDirectory)) {
    return [];
  }

  const fileNames = fs.readdirSync(blogDirectory).filter((file) => file.endsWith(".md"));

  const allPosts = fileNames.map((fileName) => {
    const slug = fileName.replace(/\.md$/, "");
    const fullPath = path.join(blogDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(fileContents);

    const splitContent = splitMultilingualMarkdown(content);
    const contentHtml = marked.parse(splitContent.vi, { async: false }) as string;

    const rawEn = data.contentEn || splitContent.en || "";
    const rawKo = data.contentKo || splitContent.ko || "";
    const rawJa = data.contentJa || splitContent.ja || "";

    const contentHtmlEn = rawEn
      ? (marked.parse(rawEn, { async: false }) as string)
      : undefined;
    const contentHtmlKo = rawKo
      ? (marked.parse(rawKo, { async: false }) as string)
      : undefined;
    const contentHtmlJa = rawJa
      ? (marked.parse(rawJa, { async: false }) as string)
      : undefined;

    // Normalize topic aliases so drill scenarios and images always match accurately
    let topicId = data.topicId || "workplace-meetings";
    if (topicId === "travel-survival") topicId = "travel-emergencies";
    if (topicId === "job-interviews") topicId = "job-interview";

    const defaultTopicImages: Record<string, string> = {
      "workplace-meetings": "/images/blog/workplace-meetings.jpg",
      "job-interview": "/images/blog/job-interviews.jpg",
      "job-interviews": "/images/blog/job-interviews.jpg",
      "travel-emergencies": "/images/blog/travel-survival.jpg",
      "travel-survival": "/images/blog/travel-survival.jpg",
      "daily-smalltalk": "/images/blog/daily-smalltalk.jpg",
      "academic-debate": "/images/blog/workplace-meetings.jpg",
    };

    return {
      slug,
      title: data.title || "",
      titleEn: data.titleEn || "",
      titleKo: data.titleKo || "",
      titleJa: data.titleJa || "",
      seoTitle: data.seoTitle || data.title || "",
      description: data.description || "",
      category: data.category || "Luyện Phản Xạ Tiếng Hàn",
      topicId,
      readingTime: data.readingTime || "5 phút đọc",
      date: data.date || "2026-10-31",
      dateFormatted: data.dateFormatted || data.date || "31/10/2026",
      coverImage: data.coverImage || defaultTopicImages[topicId] || "/images/blog/workplace-meetings.jpg",
      coverAlt: data.coverAlt || data.title || "",
      excerpt: data.excerpt || "",
      excerptEn: data.excerptEn || "",
      excerptKo: data.excerptKo || "",
      excerptJa: data.excerptJa || "",
      ctaHeading:
        data.ctaHeading || "Đừng Chỉ Đọc Lý Thuyết — Hãy Thử Phản Xạ Trong 8 Giây!",
      ctaHeadingEn: data.ctaHeadingEn || "",
      ctaHeadingKo: data.ctaHeadingKo || "",
      ctaHeadingJa: data.ctaHeadingJa || "",
      ctaSubheading:
        data.ctaSubheading ||
        "Trải nghiệm đồng hồ đếm ngược áp lực thực tế và nhận phân tích sửa lỗi từng từ từ AI Native Coach hoàn toàn miễn phí.",
      ctaSubheadingEn: data.ctaSubheadingEn || "",
      ctaSubheadingKo: data.ctaSubheadingKo || "",
      ctaSubheadingJa: data.ctaSubheadingJa || "",
      ctaButtonText: data.ctaButtonText || "Vào Phòng Luyện Phản Xạ Ngay ➜",
      ctaButtonTextEn: data.ctaButtonTextEn || "",
      ctaButtonTextKo: data.ctaButtonTextKo || "",
      ctaButtonTextJa: data.ctaButtonTextJa || "",
      contentHtml,
      contentHtmlEn,
      contentHtmlKo,
      contentHtmlJa,
    };
  });

  return allPosts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  const cleanSlug = slug.replace(/\.html$/, "");
  const posts = getAllPosts();
  return posts.find((post) => post.slug === cleanSlug);
}
