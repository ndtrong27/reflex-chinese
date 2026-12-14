import React from "react";
import type { Metadata } from "next";
import { getAllPosts } from "@/lib/blog";
import { BlogArchiveClient } from "@/components/BlogArchiveClient";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://reflex-chinese.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Cẩm Nang Luyện Phản Xạ Tiếng Trung & Kính Ngữ Thực Chiến | ReflexChinese",
  description:
    "Thư viện bài viết hướng dẫn bỏ thói quen dịch nhẩm, phân biệt 합쇼체/해요체/반말, quy tắc biến âm Patchim, mẫu câu công sở, phỏng vấn và du lịch Trung Quốc theo chuẩn HSK 1–6.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Cẩm Nang Luyện Phản Xạ Tiếng Trung & Kính Ngữ Thực Chiến | ReflexChinese",
    description:
      "Tổng hợp mẫu câu phản xạ tiếng Trung công sở, phỏng vấn, đời sống và du lịch Seoul theo chuẩn HSK 1–6.",
    url: "/blog",
    type: "website",
    images: [
      {
        url: "/cover.png",
        width: 1200,
        height: 675,
        alt: "ReflexChinese Blog Archive Cover",
      },
    ],
  },
};

export default function BlogArchivePage() {
  const posts = getAllPosts();
  return <BlogArchiveClient posts={posts} />;
}
