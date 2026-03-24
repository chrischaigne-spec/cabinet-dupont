"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { team } from "@/data/site";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

export default function Team() {
  // Put founder first, then the rest
  const founder = team.find((m) => m.founder);
  const others = team.filter((m) => !m.founder);

  return (
    <section id="equipe" className="py-20 lg:py-28 bg-[#F8F9FB] scroll-mt-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="text-[11px] uppercase tracking-[0.25em] text-accent-dark font-medium mb-5">
            L&apos;équipe
          </p>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-navy">
            Des femmes et des hommes
            <br />
            <span className="italic text-accent-dark">de confiance.</span>
          </h2>
          <p className="mt-6 text-[16px] text-slate-custom leading-[1.8]">
            7 collaborateurs unis par l&apos;exigence, la passion du métier et
            le sens du service client.
          </p>
        </motion.div>

        {/* Founder — featured card */}
        {founder && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
            className="mt-20 mx-auto max-w-2xl"
          >
            <Link href={`/equipe/${founder.slug}`} className="group relative overflow-hidden rounded-2xl bg-white border border-accent-brand/20 shadow-lg shadow-accent-brand/[0.08] transition-all duration-700 hover:shadow-2xl hover:shadow-accent-brand/[0.08] md:flex block">
              {/* Photo */}
              <div className="relative h-56 sm:h-72 md:h-auto md:w-64 flex-shrink-0 overflow-hidden bg-slate-100">
                <Image
                  src={founder.photo}
                  alt={`Portrait de ${founder.name}`}
                  fill
                  className="object-cover object-center grayscale-[30%] group-hover:grayscale-0 scale-105 group-hover:scale-100 transition-all duration-700"
                  sizes="(max-width: 768px) 100vw, 256px"
                />
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-accent-brand via-accent-light to-accent-brand scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
              </div>

              {/* Info */}
              <div className="p-8 md:p-10 flex flex-col justify-center">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-brand mb-2">
                  Fondateur
                </p>
                <h3 className="font-heading text-2xl font-medium text-navy tracking-tight">
                  {founder.name}
                </h3>
                <p className="mt-1.5 text-[13px] font-semibold uppercase tracking-[0.1em] text-accent-dark">
                  {founder.role}
                </p>
                <p className="mt-4 text-[14px] text-slate-custom leading-[1.7]">
                  {founder.bio}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-accent-dark group-hover:gap-2.5 transition-all">
                  Voir le parcours <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          </motion.div>
        )}

        {/* Team Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {others.map((member) => (
            <motion.div
              key={member.name}
              variants={itemVariants}
            >
              <Link
                href={`/equipe/${member.slug}`}
                className="group relative overflow-hidden rounded-2xl bg-white border border-slate-200/80 transition-all duration-700 hover:border-accent-brand/30 hover:shadow-2xl hover:shadow-accent-brand/10 block"
              >
                {/* Photo area */}
                <div className="relative h-60 sm:h-72 md:h-80 overflow-hidden bg-slate-100">
                  <Image
                    src={member.photo}
                    alt={`Portrait de ${member.name}`}
                    fill
                    className="object-cover object-center grayscale-[30%] group-hover:grayscale-0 scale-105 group-hover:scale-100 transition-all duration-700"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/20 via-transparent to-transparent opacity-100 group-hover:opacity-0 transition-opacity duration-700" />

                  {/* Brand accent line on hover */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-accent-brand via-accent-light to-accent-brand scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
                </div>

                {/* Info */}
                <div className="p-7">
                  <h3 className="font-heading text-xl font-medium text-navy tracking-tight">
                    {member.name}
                  </h3>
                  <p className="mt-1.5 text-[13px] font-semibold uppercase tracking-[0.1em] text-accent-dark">
                    {member.role}
                  </p>
                  <p className="mt-3 text-[13px] text-slate-custom leading-relaxed">
                    {member.bio}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-accent-dark group-hover:gap-2.5 transition-all">
                    Voir le parcours <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
