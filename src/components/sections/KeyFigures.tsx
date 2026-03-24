"use client";

import { motion } from "framer-motion";
import AnimatedCounter from "@/components/AnimatedCounter";
import { keyFigures } from "@/data/site";

export default function KeyFigures() {
  return (
    <section className="relative py-20 lg:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-accent-brand/[0.04] to-background" />

      {/* Brand slash — large, visible */}
      <motion.div
        initial={{ opacity: 0, x: 60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.3 }}
        className="absolute -right-8 top-[5%] bottom-[5%] w-[180px] lg:w-[260px] pointer-events-none"
      >
        <svg
          viewBox="0 0 200 600"
          fill="none"
          className="h-full w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M200 0 L60 600 L20 600 L160 0 Z"
            fill="url(#keyfig-grad)"
          />
          <defs>
            <linearGradient
              id="keyfig-grad"
              x1="100"
              y1="0"
              x2="100"
              y2="600"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#14B8A6" stopOpacity="0" />
              <stop offset="0.3" stopColor="#14B8A6" stopOpacity="0.12" />
              <stop offset="0.7" stopColor="#2DD4BF" stopOpacity="0.08" />
              <stop offset="1" stopColor="#14B8A6" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <p className="text-[11px] uppercase tracking-[0.25em] text-accent-dark font-medium mb-5">
            En chiffres
          </p>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-navy">
            La confiance se{" "}
            <span className="italic text-accent-dark">mesure.</span>
          </h2>
        </motion.div>

        {/* Figures grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-slate-200/60 rounded-3xl overflow-hidden border border-slate-200/60">
          {keyFigures.map((fig, i) => (
            <motion.div
              key={fig.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.15,
                ease: "easeOut" as const,
              }}
              className="bg-white p-6 sm:p-8 lg:p-12 text-center group hover:bg-accent-subtle transition-colors duration-700"
            >
              <p className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-navy tracking-tight">
                <AnimatedCounter
                  target={fig.value}
                  suffix={fig.suffix}
                  duration={2.5}
                />
              </p>
              <p className="mt-4 text-[15px] font-semibold text-navy tracking-tight">
                {fig.label}
              </p>
              <p className="mt-2 text-[13px] text-slate-custom leading-relaxed">
                {fig.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
