"use client";

import { motion } from "framer-motion";
import { Gauge, Search, ShieldCheck, Globe, Zap, ArrowUpRight } from "lucide-react";

const metrics = [
  { score: 98, label: "Performance", icon: Zap },
  { score: 100, label: "Accessibilité", icon: ShieldCheck },
  { score: 100, label: "SEO", icon: Search },
  { score: 100, label: "Best Practices", icon: Globe },
];

const techStack = [
  "Next.js 16",
  "TypeScript",
  "Tailwind CSS v4",
  "Framer Motion",
  "SSG ultra-rapide",
  "Schema.org",
  "RGPD compliant",
  "100% responsive",
];

function ScoreRing({ score }: { score: number }) {
  const size = 56;
  const radius = (size - 5) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="3"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#22C55E"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset: offset }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-[15px] font-bold text-white">{score}</span>
      </div>
    </div>
  );
}

export default function PerformanceBanner() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #0a0a1a 0%, #111128 50%, #0a0a1a 100%)",
      }}
    >
      {/* Subtle glow effect like the Esprit Digital hero */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full opacity-20"
        style={{
          background: "radial-gradient(ellipse, rgba(120, 100, 255, 0.3), transparent 70%)",
        }}
      />

      {/* Top separator */}
      <div className="border-t border-white/[0.08]" />

      <div className="relative mx-auto max-w-4xl px-6 py-16 lg:py-24">
        {/* Small label */}
        <p
          className="text-center text-[12px] font-medium text-white/40 tracking-widest uppercase mb-10"
          style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
        >
          Ce site a été conçu et développé par
        </p>

        {/* Agency name — serif italic like Esprit Digital hero */}
        <div className="text-center mb-4">
          <h2
            className="text-[32px] sm:text-[42px] font-light text-white/90 uppercase tracking-[0.12em]"
            style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
          >
            Esprit Digital
          </h2>
        </div>

        {/* Tagline pill like the Esprit Digital hero */}
        <div className="flex justify-center mb-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-5 py-2">
            <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
            <span
              className="text-[13px] text-white/60"
              style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
            >
              Agence web · Région lyonnaise — Disponible pour votre projet
            </span>
          </div>
        </div>

        {/* Subtitle */}
        <p
          className="text-center text-[15px] text-white/40 max-w-md mx-auto leading-relaxed mb-14"
          style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
        >
          Sites vitrines premium, SEO et solutions digitales
          pour les professionnels qui veulent se démarquer.
        </p>

        {/* Lighthouse scores — dark card */}
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-sm p-8 mb-8">
          <div className="flex items-center gap-2 mb-6">
            <Gauge className="h-4 w-4 text-green-400" />
            <p
              className="text-[12px] font-semibold text-white/50 uppercase tracking-wider"
              style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
            >
              Scores Google Lighthouse de ce site
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {metrics.map((m) => {
              const Icon = m.icon;
              return (
                <div key={m.label} className="text-center">
                  <div className="flex justify-center mb-3">
                    <ScoreRing score={m.score} />
                  </div>
                  <div className="flex items-center justify-center gap-1.5">
                    <Icon className="h-3.5 w-3.5 text-white/30" />
                    <p
                      className="text-[13px] font-medium text-white/60"
                      style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
                    >
                      {m.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tech stack */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-1.5 text-[12px] font-medium text-white/40"
              style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* CTA — matches Esprit Digital red/coral CTA style */}
        <div className="text-center">
          <a
            href="https://esprit-digital.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-[14px] font-semibold text-white transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20 hover:scale-[1.02]"
            style={{
              fontFamily: "system-ui, -apple-system, sans-serif",
              background: "linear-gradient(135deg, #6C5CE7, #8B7CF7)",
            }}
          >
            Discuter de votre projet
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <p
            className="mt-4 text-[12px] text-white/30"
            style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
          >
            Premier échange offert — Réponse sous 24h
          </p>
        </div>
      </div>
    </section>
  );
}
