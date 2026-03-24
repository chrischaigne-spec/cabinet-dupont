import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import FloatingCTA from "@/components/FloatingCTA";
import { team, siteConfig } from "@/data/site";
import {
  ArrowLeft,
  Briefcase,
  GraduationCap,
  Target,
  Linkedin,
} from "lucide-react";
import ArticleCTA from "@/components/ArticleCTA";
import TeamMemberCTA from "@/components/TeamMemberCTA";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return team.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const member = team.find((m) => m.slug === slug);
  if (!member) return {};

  return {
    title: `${member.name} — ${member.role} | ${siteConfig.name}`,
    description: `${member.name}, ${member.role} chez ${siteConfig.shortName}. ${member.specialty}. Découvrez son parcours et ses domaines d'intervention.`,
    openGraph: {
      title: `${member.name} — ${member.role}`,
      description: member.bio,
      type: "profile",
      locale: "fr_FR",
    },
  };
}

export default async function TeamMemberPage({ params }: Props) {
  const { slug } = await params;
  const member = team.find((m) => m.slug === slug);
  if (!member) notFound();

  const otherMembers = team.filter((m) => m.slug !== slug).slice(0, 3);

  return (
    <>
      <Navbar />
      <main id="main">
        {/* Hero */}
        <section className="relative bg-navy text-white overflow-hidden">
          <div className="absolute right-[5%] top-0 bottom-0 w-[300px] lg:w-[400px] hidden md:block pointer-events-none opacity-[0.08]">
            <svg
              viewBox="0 0 200 600"
              fill="none"
              className="h-full w-full"
              preserveAspectRatio="none"
            >
              <path d="M200 0 L60 600 L0 600 L140 0 Z" fill="#14B8A6" />
            </svg>
          </div>

          <div className="relative mx-auto max-w-7xl px-6 pt-36 pb-16 lg:px-8 lg:pt-44 lg:pb-20">
            <Link
              href="/#equipe"
              className="inline-flex items-center gap-2 text-[13px] text-white/50 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              L&apos;équipe
            </Link>

            <div className="mt-8 flex flex-col md:flex-row items-start gap-8">
              {/* Photo */}
              <div className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-2xl overflow-hidden flex-shrink-0 border-2 border-white/10">
                <Image
                  src={member.photo}
                  alt={`Portrait de ${member.name}`}
                  fill
                  className="object-cover object-center"
                  sizes="192px"
                  priority
                />
              </div>

              {/* Info */}
              <div>
                {member.founder && (
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-light mb-2">
                    Fondateur
                  </p>
                )}
                <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight">
                  {member.name}
                </h1>
                <p className="mt-2 text-xl text-accent-light font-light">
                  {member.role}
                </p>
                <p className="mt-1 text-[14px] text-white/50">
                  {member.specialty} · {member.experience} d&apos;expérience
                </p>

                <div className="mt-6 flex items-center gap-4">
                  <TeamMemberCTA firstName={member.name.split(" ")[0]} />
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 text-white/50 hover:text-white hover:border-white/40 transition-colors"
                      aria-label={`LinkedIn de ${member.name}`}
                    >
                      <Linkedin className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Full bio */}
        <section className="py-14 lg:py-20">
          <div className="mx-auto max-w-3xl px-6 lg:px-8">
            <h2 className="font-heading text-2xl sm:text-3xl font-medium text-navy tracking-tight mb-6">
              Parcours
            </h2>
            <p className="text-[16px] text-slate-custom leading-[1.85]">
              {member.fullBio}
            </p>
          </div>
        </section>

        {/* Details grid */}
        <section className="py-14 lg:py-20 bg-[#F8F9FB]">
          <div className="mx-auto max-w-5xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {/* Diplomas */}
              <div className="rounded-2xl bg-white border border-slate-200/80 p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-brand/10 text-accent-brand">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <h3 className="text-[15px] font-semibold text-navy">
                    Formation
                  </h3>
                </div>
                <ul className="space-y-3">
                  {member.diplomas.map((d) => (
                    <li
                      key={d}
                      className="text-[14px] text-slate-custom leading-snug pl-4 border-l-2 border-accent-brand/30"
                    >
                      {d}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Experience */}
              <div className="rounded-2xl bg-white border border-slate-200/80 p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-brand/10 text-accent-brand">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <h3 className="text-[15px] font-semibold text-navy">
                    Expérience
                  </h3>
                </div>
                <p className="text-4xl font-heading font-light text-navy tracking-tight">
                  {member.experience}
                </p>
                <p className="mt-2 text-[14px] text-slate-custom">
                  d&apos;expérience professionnelle dans le domaine{" "}
                  {member.specialty.toLowerCase()}.
                </p>
              </div>

              {/* Targets */}
              <div className="rounded-2xl bg-white border border-slate-200/80 p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-brand/10 text-accent-brand">
                    <Target className="h-5 w-5" />
                  </div>
                  <h3 className="text-[15px] font-semibold text-navy">
                    Domaines d&apos;intervention
                  </h3>
                </div>
                <ul className="space-y-3">
                  {member.targets.map((t) => (
                    <li
                      key={t}
                      className="text-[14px] text-slate-custom leading-snug pl-4 border-l-2 border-accent-brand/30"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-14 lg:py-20">
          <div className="mx-auto max-w-3xl px-6 lg:px-8">
            <ArticleCTA />
          </div>
        </section>

        {/* Other team members */}
        <section className="py-14 lg:py-20 bg-[#F8F9FB]">
          <div className="mx-auto max-w-5xl px-6 lg:px-8">
            <h2 className="font-heading text-2xl sm:text-3xl font-light text-navy tracking-tight mb-8">
              Les autres membres de l&apos;équipe
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {otherMembers.map((m) => (
                <Link
                  key={m.slug}
                  href={`/equipe/${m.slug}`}
                  className="group flex items-center gap-4 rounded-2xl bg-white border border-slate-200/80 p-5 transition-all duration-500 hover:border-accent-brand/30 hover:shadow-lg"
                >
                  <div className="relative h-14 w-14 rounded-xl overflow-hidden flex-shrink-0">
                    <Image
                      src={m.photo}
                      alt={m.name}
                      fill
                      className="object-cover"
                      sizes="56px"
                    />
                  </div>
                  <div>
                    <p className="text-[15px] font-semibold text-navy group-hover:text-accent-dark transition-colors">
                      {m.name}
                    </p>
                    <p className="text-[13px] text-slate-custom">{m.role}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingCTA />
    </>
  );
}
