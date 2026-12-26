"use client";

import React from "react";
import Link from "next/link";
import { BlogPost } from "@/lib/blog";
import { ResolvedBlogPracticeKit } from "@/data/blogPracticeMap";
import { useLanguage } from "@/context/LanguageContext";
import { BLOG_UI_STRINGS, getLocalizedPost } from "@/lib/blogI18n";
import { LanguageToggle } from "@/components/LanguageToggle";
import { ThemeToggle } from "@/components/ThemeToggle";
import { KunLogo } from "@/components/KunLogo";
import { BlogPracticeWidget } from "@/components/BlogPracticeWidget";
import { YouTubeLink } from "@/components/YouTubeLink";
import {
  Clock,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  BrainCircuit,
} from "lucide-react";

interface BlogDetailClientProps {
  post: BlogPost;
  relatedPosts: BlogPost[];
  practiceKit: ResolvedBlogPracticeKit;
}

export const BlogDetailClient: React.FC<BlogDetailClientProps> = ({
  post,
  relatedPosts,
  practiceKit,
}) => {
  const { language, t } = useLanguage();
  const ui = BLOG_UI_STRINGS[language];

  const localizedPost = getLocalizedPost(post, language);
  const localizedRelated = relatedPosts.map((p) => getLocalizedPost(p, language));

  return (
    <div
      lang={language}
      className="min-h-screen flex flex-col kun-ocean-canvas text-[#1C1917] dark:text-[#F8FAFC] transition-colors duration-200"
    >
      {/* Crisp Sticky Top Header */}
      <header className="sticky top-0 z-40 w-full shrink-0 kun-floating-header">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2">
          <Link
            href={`/?utm_source=blog&utm_medium=header_logo&utm_campaign=${post.slug}`}
            className="flex items-center group shrink-0"
          >
            <KunLogo size="md" showBadge={false} subtitle={t.header.subtitle} />
          </Link>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 h-[38px] rounded-xl text-xs font-bold text-[#57534E] dark:text-[#94A3B8] hover:bg-[#F7F4EC] dark:hover:bg-[#223039] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden md:inline">{ui.allArticles}</span>
            </Link>
            <LanguageToggle variant="adaptive" />
            <ThemeToggle />
            <Link
              href={`/?skill=reflex&utm_source=blog&utm_medium=header_cta&utm_campaign=${post.slug}`}
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 h-[38px] rounded-xl text-xs font-extrabold bg-[#DC2626] hover:bg-[#B91C1C] text-white border-2 border-[#B91C1C] transition-colors shrink-0"
            >
              <span className="hidden sm:inline">{ui.practiceCta}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Article Hero (concise, no redundant excerpt) */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="px-3 py-1 rounded-full bg-[#DCFCE7] dark:bg-emerald-500/15 text-[#15803D] dark:text-[#86EFAC] font-extrabold border border-[#86EFAC] dark:border-emerald-400/30">
              {localizedPost.category}
            </span>
            <span className="flex items-center gap-1 text-[#57534E] dark:text-[#94A3B8] font-semibold">
              <Clock className="w-3.5 h-3.5 text-[#16A34A] dark:text-[#4ADE80]" />
              <span>{localizedPost.readingTime}</span>
            </span>
            <span className="text-[#78716C] dark:text-slate-400">
              • {ui.updatedLabel} {localizedPost.dateFormatted}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#1C1917] dark:text-[#F8FAFC] leading-tight">
            {localizedPost.title}
          </h1>
        </div>

        {/* Interactive 10s Reflex Drill & Key Phrases Widget */}
        <BlogPracticeWidget slug={post.slug} kit={practiceKit} />

        {/* Article Body Content */}
        <article className="glass-panel rounded-3xl p-6 sm:p-10">
          <div
            className="blog-prose"
            dangerouslySetInnerHTML={{ __html: localizedPost.contentHtml }}
          />
        </article>

        {/* Bottom CTA Box */}
        <section className="blog-deferred-section glass-navy-card rounded-3xl p-8 text-center text-white space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-extrabold text-[#FEF08A]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{ui.aiCoachInstantBadge}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black tracking-tight">
            {localizedPost.ctaHeading}
          </h2>
          <p className="text-sm text-emerald-50 max-w-xl mx-auto leading-relaxed">
            {localizedPost.ctaSubheading}
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Link
              href={`/?utm_source=blog&utm_medium=bottom_cta&utm_campaign=${post.slug}`}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-extrabold text-sm btn-gamified-amber"
            >
              <BrainCircuit className="w-4 h-4" />
              <span>{localizedPost.ctaButtonText}</span>
            </Link>
            <YouTubeLink variant="cta-button" placement="blog_detail_cta" />
          </div>
        </section>

        {/* Related Posts */}
        {localizedRelated.length > 0 && (
          <section className="blog-deferred-section space-y-5 pt-4">
            <h2 className="text-xl font-extrabold text-[#1C1917] dark:text-white tracking-tight">
              {ui.relatedHeading}
            </h2>
            <div className="grid sm:grid-cols-2 gap-5">
              {localizedRelated.slice(0, 4).map((rel) => (
                <article
                  key={rel.slug}
                  className="glass-card rounded-2xl p-5 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <span className="inline-block text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-[#FEF3C7] dark:bg-amber-500/20 text-[#92400E] dark:text-[#FCD34D]">
                      {rel.category}
                    </span>
                    <h3 className="text-base font-extrabold text-[#1C1917] dark:text-white leading-snug line-clamp-2 hover:text-[#16A34A] dark:hover:text-[#4ADE80] transition-colors">
                      <Link href={`/blog/${rel.slug}`} className="hover:underline">
                        {rel.title}
                      </Link>
                    </h3>
                  </div>
                  <div className="pt-3 mt-3 border-t-2 border-[#F2EFE8] dark:border-[#2C3D48] flex items-center justify-between text-xs">
                    <span className="text-[#78716C]">{rel.readingTime}</span>
                    <Link
                      href={`/blog/${rel.slug}`}
                      className="font-extrabold text-[#16A34A] dark:text-[#4ADE80] inline-flex items-center gap-1"
                    >
                      <span>{ui.readNow}</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </main>

      <footer className="border-t-2 border-[#E7E2D7] dark:border-[#2C3D48] py-4 text-center text-xs text-[#57534E] dark:text-[#94A3B8] bg-white dark:bg-[#162026]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>{ui.footerCopyright}</span>
          <div className="flex items-center gap-4">
            <YouTubeLink variant="footer-inline" placement="blog_detail_footer" />
            <Link href="/blog" className="hover:text-[#16A34A] dark:hover:text-[#4ADE80] hover:underline">
              {ui.footerLibrary}
            </Link>
            <Link
              href={`/?utm_source=blog&utm_medium=footer&utm_campaign=${post.slug}`}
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
