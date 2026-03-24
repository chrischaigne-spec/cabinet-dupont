import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import FloatingCTA from "@/components/FloatingCTA";
import { blogPosts, siteConfig } from "@/data/site";
import ArticleCTA from "@/components/ArticleCTA";
import { ArrowLeft, Clock, CalendarDays } from "lucide-react";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: `${post.title} | ${siteConfig.name}`,
      description: post.excerpt,
      type: "article",
      locale: "fr_FR",
      publishedTime: post.date,
    },
  };
}

export default async function BlogArticle({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const otherPosts = blogPosts.filter((p) => p.slug !== slug).slice(0, 2);

  // Simple markdown-like rendering: split by ## headings
  const renderContent = (content: string) => {
    const sections = content.split(/^## /gm).filter(Boolean);
    return sections.map((section, i) => {
      const lines = section.split("\n");
      const heading = lines[0];
      const body = lines.slice(1).join("\n").trim();

      return (
        <div key={i} className="mb-8">
          {i > 0 || content.startsWith("## ") ? (
            <h2 className="font-heading text-2xl font-medium text-navy tracking-tight mb-4 mt-10">
              {heading}
            </h2>
          ) : null}
          <div
            className="text-[15px] text-slate-custom leading-[1.85] space-y-4"
            dangerouslySetInnerHTML={{
              __html: (i === 0 && !content.startsWith("## ") ? section : body)
                .replace(/### (.+)/g, '<h3 class="font-heading text-xl font-medium text-navy mt-8 mb-3">$1</h3>')
                .replace(/\*\*(.+?)\*\*/g, '<strong class="text-navy font-medium">$1</strong>')
                .replace(/\n\n/g, "</p><p>")
                .replace(/^- (.+)$/gm, '<li class="ml-4 pl-2 list-disc">$1</li>')
                .replace(/(<li.*<\/li>\n?)+/g, (match) => `<ul class="space-y-1.5 my-3">${match}</ul>`)
                .replace(/^(\d+)\. (.+)$/gm, '<li class="ml-4 pl-2 list-decimal">$2</li>')
                .replace(/^(?!<[hul])/gm, "<p>")
                .replace(/$(?!<\/[hul])/gm, "</p>")
                .replace(/<p><\/p>/g, "")
                .replace(/<p>(<[hul])/g, "$1")
                .replace(/(<\/[hul]>)<\/p>/g, "$1"),
            }}
          />
        </div>
      );
    });
  };

  return (
    <>
      <Navbar />
      <main id="main">
        {/* Hero */}
        <section className="relative bg-navy text-white overflow-hidden">
          <div className="relative mx-auto max-w-4xl px-6 pt-40 pb-16 lg:px-8 lg:pt-48 lg:pb-20">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-[13px] text-white/50 hover:text-white transition-colors mb-8"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Retour au blog
            </Link>

            <span className="inline-block text-[12px] font-semibold text-accent-light uppercase tracking-wider mb-4">
              {post.category}
            </span>

            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight leading-[1.15]">
              {post.title}
            </h1>

            <div className="mt-6 flex items-center gap-4 text-[13px] text-white/50">
              <span className="flex items-center gap-1.5">
                <CalendarDays className="h-3.5 w-3.5" />
                {new Date(post.date).toLocaleDateString("fr-FR", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                {post.readingTime} de lecture
              </span>
            </div>
          </div>
        </section>

        {/* Cover image */}
        <div className="relative mx-auto max-w-4xl px-6 lg:px-8 -mt-4">
          <div className="relative h-64 sm:h-80 lg:h-96 rounded-2xl overflow-hidden shadow-xl">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
              sizes="(max-width: 896px) 100vw, 896px"
              priority
            />
          </div>
        </div>

        {/* Content */}
        <article className="mx-auto max-w-3xl px-6 lg:px-8 py-12 lg:py-16">
          {renderContent(post.content)}
          <ArticleCTA />
        </article>

        {/* Related articles */}
        {otherPosts.length > 0 && (
          <section className="py-16 bg-[#F8F9FB]">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
              <h2 className="font-heading text-3xl font-light text-navy tracking-tight mb-8">
                À lire aussi
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {otherPosts.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/blog/${p.slug}`}
                    className="group flex gap-4 items-center rounded-2xl bg-white border border-slate-200/80 p-5 transition-all duration-500 hover:border-accent-brand/30 hover:shadow-lg"
                  >
                    <div className="relative h-20 w-20 rounded-xl overflow-hidden flex-shrink-0">
                      <Image
                        src={p.image}
                        alt={p.title}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </div>
                    <div>
                      <span className="text-[11px] font-semibold text-accent-dark uppercase tracking-wider">
                        {p.category}
                      </span>
                      <h3 className="mt-1 text-[15px] font-medium text-navy group-hover:text-accent-dark transition-colors line-clamp-2">
                        {p.title}
                      </h3>
                      <span className="mt-1 flex items-center gap-1 text-[12px] text-slate-custom">
                        <Clock className="h-3 w-3" />
                        {p.readingTime}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
      <FloatingCTA />
    </>
  );
}
