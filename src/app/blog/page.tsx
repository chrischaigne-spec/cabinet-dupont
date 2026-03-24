import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import FloatingCTA from "@/components/FloatingCTA";
import { blogPosts } from "@/data/site";
import { Clock, ArrowRight, CalendarDays } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog — Actualités comptables et fiscales",
  description:
    "Conseils, guides et actualités pour les entrepreneurs lyonnais. Comptabilité, fiscalité, création d'entreprise et gestion sociale.",
};

export default function BlogIndex() {
  const featured = blogPosts[0];
  const others = blogPosts.slice(1);

  return (
    <>
      <Navbar />
      <main id="main" className="pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Header */}
          <div className="max-w-2xl mb-16">
            <p className="text-[11px] uppercase tracking-[0.25em] text-accent-dark font-medium mb-5">
              Blog
            </p>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-navy leading-[1.1]">
              Actualités &{" "}
              <span className="italic text-accent-dark">conseils.</span>
            </h1>
            <p className="mt-6 text-[16px] text-slate-custom leading-[1.8] max-w-lg">
              Guides pratiques, décryptages fiscaux et conseils pour les
              entrepreneurs lyonnais.
            </p>
          </div>

          {/* Featured article */}
          <Link
            href={`/blog/${featured.slug}`}
            className="group block mb-12"
          >
            <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition-all duration-500 hover:border-accent-brand/30 hover:shadow-xl hover:shadow-accent-brand/[0.06] md:flex">
              <div className="relative h-52 sm:h-64 md:h-auto md:w-1/2 flex-shrink-0 overflow-hidden">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-accent-dark uppercase tracking-wider mb-4">
                  {featured.category}
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-medium text-navy tracking-tight group-hover:text-accent-dark transition-colors">
                  {featured.title}
                </h2>
                <p className="mt-3 text-[15px] text-slate-custom leading-[1.7]">
                  {featured.excerpt}
                </p>
                <div className="mt-6 flex items-center gap-4 text-[13px] text-slate-custom">
                  <span className="flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5" />
                    {new Date(featured.date).toLocaleDateString("fr-FR", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    {featured.readingTime} de lecture
                  </span>
                </div>
                <div className="mt-6">
                  <span className="inline-flex items-center gap-2 text-[14px] font-semibold text-accent-dark group-hover:gap-3 transition-all">
                    Lire l&apos;article
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </div>
          </Link>

          {/* Other articles */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {others.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition-all duration-500 hover:border-accent-brand/30 hover:shadow-xl hover:shadow-accent-brand/[0.06]"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 640px) 100vw, 50vw"
                  />
                </div>
                <div className="p-6">
                  <span className="text-[12px] font-semibold text-accent-dark uppercase tracking-wider">
                    {post.category}
                  </span>
                  <h3 className="mt-2 font-heading text-xl font-medium text-navy tracking-tight group-hover:text-accent-dark transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-[14px] text-slate-custom leading-[1.7] line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="mt-4 flex items-center gap-4 text-[12px] text-slate-custom">
                    <span className="flex items-center gap-1.5">
                      <CalendarDays className="h-3 w-3" />
                      {new Date(post.date).toLocaleDateString("fr-FR", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3 w-3" />
                      {post.readingTime}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
      <FloatingCTA />
    </>
  );
}
