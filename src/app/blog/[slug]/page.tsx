import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllPosts, getPostBySlug } from "@/lib/blog";
import { resolveBlogPracticeKit } from "@/data/blogPracticeMap";
import { BlogDetailClient } from "@/components/BlogDetailClient";
import { YOUTUBE_CHANNEL_URL } from "@/lib/socialLinks";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://reflexchinese.vercel.app";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return {
      title: "Không tìm thấy bài viết | ReflexChinese",
    };
  }

  return {
    title: post.seoTitle,
    description: post.description,
    alternates: {
      canonical: `${SITE_URL}/blog/${post.slug}`,
    },
    openGraph: {
      title: post.seoTitle,
      description: post.description,
      type: "article",
      url: `${SITE_URL}/blog/${post.slug}`,
      images: [
        {
          url: post.coverImage.startsWith("http")
            ? post.coverImage
            : `${SITE_URL}${post.coverImage}`,
          width: 1200,
          height: 675,
          alt: post.coverAlt || post.title,
        },
      ],
    },
  };
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getAllPosts().filter((p) => p.slug !== post.slug);
  const practiceKit = resolveBlogPracticeKit(post.slug, post.topicId);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    author: {
      "@type": "Organization",
      name: "ReflexChinese",
      url: SITE_URL,
      sameAs: [YOUTUBE_CHANNEL_URL],
    },
    publisher: {
      "@type": "Organization",
      name: "ReflexChinese",
      url: SITE_URL,
      sameAs: [YOUTUBE_CHANNEL_URL],
    },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BlogDetailClient
        post={post}
        relatedPosts={relatedPosts}
        practiceKit={practiceKit}
      />
    </>
  );
}
