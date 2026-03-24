"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Calculator,
  Landmark,
  Search,
  Users,
  ShieldCheck,
  BarChart3,
  Clock,
  Target,
  TrendingUp,
  Eye,
  Lightbulb,
  ChevronDown,
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
} from "lucide-react";
import { services } from "@/data/site";
import type { Service } from "@/data/site";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  calculator: Calculator,
  landmark: Landmark,
  search: Search,
  users: Users,
  "shield-check": ShieldCheck,
  "bar-chart-3": BarChart3,
  clock: Clock,
  target: Target,
  "trending-up": TrendingUp,
  "badge-check": ShieldCheck,
  eye: Eye,
  lightbulb: Lightbulb,
};

function FAQItem({
  question,
  answer,
  index,
}: {
  question: string;
  answer: string;
  index: number;
}) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="border-b border-slate-200/80 last:border-0"
    >
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-6 text-left cursor-pointer group"
      >
        <span className="text-[16px] font-medium text-navy pr-8 group-hover:text-accent-dark transition-colors">
          {question}
        </span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0"
        >
          <ChevronDown className="h-5 w-5 text-slate-custom" />
        </motion.div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-[15px] text-slate-custom leading-[1.8] max-w-3xl">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function ExpertisePageContent({
  service,
}: {
  service: Service;
}) {
  const HeroIcon = iconMap[service.icon];

  return (
    <main>
      {/* Hero */}
      <section className="relative bg-navy text-white overflow-hidden">
        {/* Diagonal accent */}
        <div className="absolute right-[5%] top-0 bottom-0 w-[300px] lg:w-[400px] hidden md:block pointer-events-none opacity-[0.08]">
          <svg
            viewBox="0 0 200 600"
            fill="none"
            className="h-full w-full"
            preserveAspectRatio="none"
          >
            <path
              d="M200 0 L60 600 L0 600 L140 0 Z"
              fill="#14B8A6"
            />
          </svg>
        </div>

        <div className="relative mx-auto max-w-7xl px-6 pt-40 pb-20 lg:px-8 lg:pt-48 lg:pb-28">
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link
              href="/#services"
              className="inline-flex items-center gap-2 text-[13px] text-white/50 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Nos expertises
            </Link>
          </motion.div>

          <div className="mt-8 flex items-start gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden sm:flex h-20 w-20 items-center justify-center rounded-2xl bg-accent-brand/20 text-accent-light flex-shrink-0"
            >
              {HeroIcon && <HeroIcon className="h-9 w-9" />}
            </motion.div>
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="font-heading text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight"
              >
                {service.title}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mt-2 text-xl text-accent-light font-light"
              >
                {service.benefit}
              </motion.p>
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-8 text-[17px] leading-[1.8] text-white/60 max-w-2xl"
          >
            {service.heroDescription}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-10"
          >
            <button
              onClick={() =>
                window.dispatchEvent(new CustomEvent("open-booking"))
              }
              className="inline-flex items-center gap-2.5 bg-accent-brand text-white text-[14px] font-semibold rounded-full px-8 py-3.5 shadow-lg shadow-accent-brand/30 hover:bg-accent-light hover:shadow-xl transition-all duration-500 cursor-pointer"
            >
              <CalendarDays className="h-4 w-4" />
              Prendre rendez-vous
            </button>
          </motion.div>
        </div>
      </section>

      {/* Cover image — overlap like blog articles */}
      <div className="relative mx-auto max-w-5xl px-6 lg:px-8 -mt-6">
        <div className="relative h-52 sm:h-64 lg:h-80 rounded-2xl overflow-hidden shadow-xl">
          <Image
            src={service.image}
            alt={service.title}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 960px"
            priority
          />
        </div>
      </div>

      {/* Benefits */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <p className="text-[11px] uppercase tracking-[0.25em] text-accent-dark font-medium mb-5">
              Pourquoi nous choisir
            </p>
            <h2 className="font-heading text-4xl sm:text-5xl font-light tracking-tight text-navy">
              Les avantages de{" "}
              <span className="italic text-accent-dark">notre accompagnement.</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {service.benefits.map((b, i) => {
              const Icon = iconMap[b.icon] || ShieldCheck;
              return (
                <motion.div
                  key={b.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  className="text-center"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-accent-brand/10 text-accent-brand mb-6">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="font-heading text-xl font-medium text-navy tracking-tight">
                    {b.title}
                  </h3>
                  <p className="mt-3 text-[15px] text-slate-custom leading-[1.7]">
                    {b.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sub-services */}
      <section className="py-16 lg:py-24 bg-[#F8F9FB]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl mb-16"
          >
            <p className="text-[11px] uppercase tracking-[0.25em] text-accent-dark font-medium mb-5">
              Nos prestations
            </p>
            <h2 className="font-heading text-4xl sm:text-5xl font-light tracking-tight text-navy leading-[1.1]">
              Vos enjeux,{" "}
              <span className="italic text-accent-dark">nos solutions.</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {service.subServices.map((sub, i) => (
              <motion.div
                key={sub.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group rounded-2xl bg-white border border-slate-200/80 p-8 transition-all duration-700 hover:border-accent-brand/30 hover:shadow-xl hover:shadow-accent-brand/[0.08]"
              >
                <div className="flex items-center gap-3 mb-4">
                  <CheckCircle2 className="h-5 w-5 text-accent-brand flex-shrink-0" />
                  <h3 className="text-[16px] font-semibold text-navy tracking-tight">
                    {sub.title}
                  </h3>
                </div>
                <p className="text-[14px] text-slate-custom leading-[1.7]">
                  {sub.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <p className="text-[11px] uppercase tracking-[0.25em] text-accent-dark font-medium mb-5">
              Questions fréquentes
            </p>
            <h2 className="font-heading text-4xl sm:text-5xl font-light tracking-tight text-navy">
              Vous vous posez{" "}
              <span className="italic text-accent-dark">des questions ?</span>
            </h2>
          </motion.div>

          <div className="border-t border-slate-200/80">
            {service.faqs.map((faq, i) => (
              <FAQItem
                key={faq.question}
                question={faq.question}
                answer={faq.answer}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Other expertises */}
      <section className="py-16 lg:py-24 bg-[#F8F9FB]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <p className="text-[11px] uppercase tracking-[0.25em] text-accent-dark font-medium mb-5">
              Nos autres expertises
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-light tracking-tight text-navy">
              Découvrez aussi
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {services
              .filter((s) => s.slug !== service.slug)
              .map((s, i) => {
                const Icon = iconMap[s.icon];
                return (
                  <motion.div
                    key={s.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                  >
                    <Link
                      href={`/expertise/${s.slug}`}
                      className="group flex items-center gap-4 rounded-2xl bg-white border border-slate-200/80 p-6 transition-all duration-500 hover:border-accent-brand/30 hover:shadow-lg hover:shadow-accent-brand/[0.06]"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-brand/10 text-accent-brand group-hover:bg-accent-brand group-hover:text-white transition-all duration-500 flex-shrink-0">
                        {Icon && <Icon className="h-5 w-5" />}
                      </div>
                      <div>
                        <p className="text-[15px] font-semibold text-navy">{s.title}</p>
                        <p className="text-[13px] text-slate-custom mt-0.5">{s.benefit}</p>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
          </div>
        </div>
      </section>
    </main>
  );
}
