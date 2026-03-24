"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Quote } from "lucide-react";
import { testimonials } from "@/data/site";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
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

export default function Testimonials() {
  return (
    <section className="py-20 lg:py-28">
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
            Témoignages
          </p>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-navy">
            Ils nous font{" "}
            <span className="italic text-accent-dark">confiance.</span>
          </h2>
          <p className="mt-6 text-[16px] text-slate-custom leading-[1.8]">
            Entrepreneurs, dirigeants et professions libérales partagent leur
            expérience avec notre cabinet.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-20 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.name}
              variants={itemVariants}
              className="group relative rounded-2xl border border-slate-200/80 bg-white p-8 lg:p-10 transition-all duration-700 hover:border-accent-brand/30 hover:shadow-2xl hover:shadow-accent-brand/10 flex flex-col"
            >
              {/* Quote icon */}
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-brand/10 text-accent-brand mb-6 group-hover:bg-accent-brand group-hover:text-white transition-all duration-700">
                <Quote className="h-4.5 w-4.5" />
              </div>

              {/* Quote text */}
              <blockquote className="text-[15px] text-navy leading-[1.75] font-light flex-1">
                &laquo;&nbsp;{t.quote}&nbsp;&raquo;
              </blockquote>

              {/* Author */}
              <div className="mt-8 pt-6 border-t border-slate-100 flex items-center gap-4">
                <div className="relative h-11 w-11 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-slate-100">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    fill
                    className="object-cover"
                    sizes="44px"
                  />
                </div>
                <div>
                  <p className="text-[14px] font-semibold text-navy">
                    {t.name}
                  </p>
                  <p className="text-[13px] text-slate-custom">
                    {t.role} — {t.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
