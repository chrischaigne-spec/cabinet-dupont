"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, MapPin, CalendarDays } from "lucide-react";
import { heroImage, audiences } from "@/data/site";

export default function Hero() {
  return (
    <section
      id="accueil"
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden"
    >
      {/* Background photo */}
      <Image
        src={heroImage}
        alt="Vue de Lyon — Cabinet Dupont & Associés"
        fill
        className="object-cover"
        priority
        quality={85}
        sizes="100vw"
      />

      {/* Dark overlay — gradient for depth, denser in center where text sits */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-dark/70 via-navy-dark/80 to-navy-dark/90" />

      {/* Teal radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(20,184,166,0.08),transparent)]" />

      {/* Brand shape — subtle diagonal slash */}
      <motion.div
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2, delay: 0.6 }}
        className="absolute right-[4%] top-[20%] bottom-[15%] w-[140px] lg:w-[200px] hidden md:block pointer-events-none"
      >
        <svg
          viewBox="0 0 200 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M200 0 L60 600 L20 600 L160 0 Z"
            fill="url(#brand-gradient)"
          />
          <defs>
            <linearGradient
              id="brand-gradient"
              x1="100"
              y1="0"
              x2="100"
              y2="600"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#14B8A6" stopOpacity="0" />
              <stop offset="0.3" stopColor="#14B8A6" stopOpacity="0.25" />
              <stop offset="0.7" stopColor="#2DD4BF" stopOpacity="0.15" />
              <stop offset="1" stopColor="#14B8A6" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>

      {/* Content — centered single column */}
      <div className="relative mx-auto max-w-4xl px-6 py-24 lg:py-28 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="inline-flex items-center gap-2.5 rounded-full bg-accent-brand/10 backdrop-blur-md px-5 py-2 text-[13px] tracking-wide text-accent-light border border-accent-brand/20">
            <MapPin className="h-3.5 w-3.5" />
            Expert-Comptable &middot; Lyon Presqu&apos;île
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-6 font-heading text-[clamp(2.4rem,5.5vw,4.2rem)] font-light leading-[1.1] tracking-[-0.02em] text-white"
        >
          Le cabinet qui accompagne
          <br />
          <span className="text-accent-light">les entrepreneurs lyonnais.</span>
        </motion.h1>

        {/* Audience pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-5 flex flex-wrap justify-center gap-2.5"
        >
          {audiences.map((audience) => (
            <span
              key={audience}
              className="rounded-full bg-white/[0.07] backdrop-blur-sm border border-white/[0.1] px-4 py-1.5 text-[12px] font-medium text-white/70 tracking-wide"
            >
              {audience}
            </span>
          ))}
        </motion.div>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-5 text-[16px] leading-[1.7] text-white/70 max-w-xl mx-auto"
        >
          Comptabilité, fiscalité, audit et gestion sociale —{" "}
          <strong className="text-white/90 font-medium">
            depuis plus de 20 ans
          </strong>
          , nous sécurisons vos chiffres pour que vous puissiez vous concentrer
          sur votre activité.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={() =>
              window.dispatchEvent(new CustomEvent("open-booking"))
            }
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-accent-brand text-white text-[14px] font-semibold rounded-full px-8 py-3.5 shadow-[0_8px_30px_rgba(20,184,166,0.3)] transition-all duration-300 hover:shadow-[0_12px_40px_rgba(20,184,166,0.4)] hover:bg-accent-light cursor-pointer"
          >
            <CalendarDays className="h-4 w-4" />
            Premier RDV offert
            <ArrowRight className="h-4 w-4" />
          </button>

          <a
            href="#services"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-[14px] font-medium text-white/70 hover:text-white border border-white/[0.15] rounded-full px-8 py-3.5 backdrop-blur-sm transition-all duration-300 hover:border-white/30 hover:bg-white/[0.06]"
          >
            Découvrir nos expertises
          </a>
        </motion.div>
      </div>

      {/* Decorative side line */}
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.2, delay: 1.2 }}
        className="absolute left-8 top-[25%] bottom-[25%] w-px bg-gradient-to-b from-transparent via-accent-brand/30 to-transparent origin-top hidden xl:block"
      />
    </section>
  );
}
