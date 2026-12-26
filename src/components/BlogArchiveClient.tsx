"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { BlogPost } from "@/lib/blog";
import { useLanguage } from "@/context/LanguageContext";
import { BLOG_UI_STRINGS, getLocalizedPost } from "@/lib/blogI18n";
import { LanguageToggle } from "@/components/LanguageToggle";
import { ThemeToggle } from "@/components/ThemeToggle";
import { KunLogo } from "@/components/KunLogo";
import { YouTubeLink } from "@/components/YouTubeLink";
import { Clock, ArrowRight, BookOpen } from "lucide-react";

interface BlogArchiveClientProps {
  posts: BlogPost[];
}

export const BlogArchiveClient: React.FC<BlogArchiveClientProps> = ({ posts }) => {
  const { language, t } = useLanguage();
  const ui = BLOG_UI_STRINGS[language];
  const isEn = language === "en";

  const localizedPosts = useMemo(
    () => posts.map((post) => getLocalizedPost(post, language)),
    [posts, language]
  );

  const categories = useMemo(() => {
    const unique = Array.from(new Set(localizedPosts.map((p) => p.category)));
    return unique;
  }, [localizedPosts]);

  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");

  const filteredPosts =
    selectedCategory === "ALL" || !categories.includes(selectedCategory)
      ? localizedPosts
      : localizedPosts.filter((p) => p.category === selectedCategory);

  const pageTitle =
    language === "vi"
      ? "Cẩm nang phản xạ"
      : language === "ko"
      ? "순발력 가이드"
      : language === "ja"
      ? "瞬発力ガイド"
      : "Reflex Guide";

  return (
    <div
      lang={language}
      className="min-h-screen flex flex-col kun-ocean-canvas text-[#1C1917] dark:text-[#F8FAFC] transition-colors duration-200"
    >
      {/* Crisp Top Navbar (matched to Homepage) */}
      <header className="sticky top-0 z-40 w-full shrink-0 kun-floating-header">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2">
          <Link
            href="/?utm_source=blog_archive&utm_medium=header_logo"
            className="flex items-center group shrink-0"
          >
            <KunLogo size="md" showBadge={false} subtitle={t.header.subtitle} />
          </Link>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <LanguageToggle variant="adaptive" />
            <ThemeToggle />
            <Link
              href="/?skill=reflex&utm_source=blog_archive&utm_medium=header_cta"
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 h-[38px] rounded-xl text-xs font-extrabold bg-[#DC2626] hover:bg-[#B91C1C] text-white border-2 border-[#B91C1C] transition-colors shrink-0"
            >
              <span className="hidden md:inline">{ui.headerCta}</span>
              <span className="md:hidden">{ui.practiceCta}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Compact Single-Row Toolbar: Title + Count + Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <h1 className="text-lg sm:text-xl font-extrabold text-[#1C1917] dark:text-[#F8FAFC] flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#16A34A] dark:text-[#4ADE80]" />
              <span>{pageTitle}</span>
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-[#DCFCE7] dark:bg-emerald-500/20 text-[#15803D] dark:text-[#86EFAC] border border-[#86EFAC] dark:border-emerald-400/30 tabular-nums">
              {filteredPosts.length} {isEn ? "articles" : "bài"}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedCategory("ALL")}
              className={`cursor-pointer px-3 py-1 rounded-full text-xs font-extrabold border-2 transition-all ${
                selectedCategory === "ALL" || !categories.includes(selectedCategory)
                  ? "bg-[#16A34A] text-white border-[#15803D]"
                  : "bg-white dark:bg-[#1A242B] text-[#57534E] dark:text-[#94A3B8] border-[#E7E2D7] dark:border-[#2C3D48] hover:border-[#86EFAC]"
              }`}
            >
              {isEn ? "All" : "Tất cả"}
            </button>
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`cursor-pointer px-3 py-1 rounded-full text-xs font-extrabold border-2 transition-all ${
                    isSelected
                      ? "bg-[#16A34A] text-white border-[#15803D]"
                      : "bg-white dark:bg-[#1A242B] text-[#57534E] dark:text-[#94A3B8] border-[#E7E2D7] dark:border-[#2C3D48] hover:border-[#86EFAC]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Scannable Blog Grid (No redundant excerpt prose) */}
        <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPosts.map((post) => (
            <article
              key={post.slug}
              className="glass-card rounded-2xl p-5 flex flex-col justify-between gap-4 group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FEF3C7] dark:bg-amber-500/20 text-[#92400E] dark:text-[#FCD34D] border border-[#FDE68A] dark:border-amber-400/30 font-extrabold truncate">
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1 text-[#78716C] dark:text-slate-400 font-semibold shrink-0">
                    <Clock className="w-3.5 h-3.5 text-[#16A34A] dark:text-[#4ADE80]" />
                    <span>{post.readingTime}</span>
                  </span>
                </div>

                <h2 className="text-base font-extrabold text-[#1C1917] dark:text-white leading-snug line-clamp-2 min-h-[2.75rem] group-hover:text-[#16A34A] dark:group-hover:text-[#4ADE80] transition-colors">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
              </div>

              <div className="pt-3.5 border-t-2 border-[#F2EFE8] dark:border-[#2C3D48] flex items-center justify-between">
                <span className="text-[11px] text-[#78716C] font-semibold tabular-nums">
                  {post.dateFormatted}
                </span>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-extrabold text-[#16A34A] dark:text-[#4ADE80] group-hover:translate-x-0.5 transition-transform"
                >
                  <span>{ui.readArticle}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </section>
      </main>

      <footer className="border-t-2 border-[#E7E2D7] dark:border-[#2C3D48] py-4 text-center text-xs text-[#57534E] dark:text-[#94A3B8] bg-white dark:bg-[#162026]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>{ui.footerCopyright}</span>
          <div className="flex items-center gap-4">
            <YouTubeLink variant="footer-inline" placement="blog_archive_footer" />
            <Link
              href="/?utm_source=blog_archive&utm_medium=footer"
              className="hover:text-[#16A34A] dark:hover:text-[#4ADE80] hover:underline font-bold"
            >
              {ui.footerHome}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};
