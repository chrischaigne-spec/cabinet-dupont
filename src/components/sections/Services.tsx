"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Calculator,
  Landmark,
  Search,
  Users,
  ArrowRight,
} from "lucide-react";
import { services } from "@/data/site";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  calculator: Calculator,
  landmark: Landmark,
  search: Search,
  users: Users,
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export default function Services() {
  return (
    <section id="services" className="py-20 lg:py-28 scroll-mt-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mb-12"
        >
          <p className="text-[11px] uppercase tracking-[0.25em] text-accent-dark font-medium mb-5">
            Nos expertises
          </p>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-navy leading-[1.1]">
            Des solutions{" "}
            <span className="italic text-accent-dark">sur mesure</span>
            <br />
            pour chaque enjeu.
          </h2>
          <p className="mt-6 text-[16px] text-slate-custom leading-[1.8] max-w-lg">
            Notre équipe pluridisciplinaire vous accompagne à chaque étape
            critique de la vie de votre entreprise.
          </p>
        </motion.div>

        {/* Grid 2×2 */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          {services.map((service) => {
            const Icon = iconMap[service.icon];

            return (
              <motion.div key={service.title} variants={itemVariants}>
                <Link
                  href={`/expertise/${service.slug}`}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition-all duration-500 hover:border-accent-brand/30 hover:shadow-xl hover:shadow-accent-brand/[0.06] h-full flex flex-col"
                >
                  {/* Image */}
                  <div className="relative h-40 sm:h-48 overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      sizes="(max-width: 640px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/30 via-navy/5 to-transparent" />

                    {/* Icon overlay */}
                    <div className="absolute bottom-4 left-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white/90 backdrop-blur-sm text-accent-brand shadow-lg">
                      {Icon && <Icon className="h-4.5 w-4.5" />}
                    </div>

                    {/* Arrow */}
                    <div className="absolute bottom-4 right-4 flex h-8 w-8 items-center justify-center rounded-lg bg-white/80 backdrop-blur-sm text-slate-custom opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-500">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 sm:p-8 flex-1 flex flex-col">
                    <h3 className="font-heading text-2xl font-medium text-navy tracking-tight">
                      {service.title}
                    </h3>

                    <p className="mt-1.5 text-[14px] font-medium text-accent-dark">
                      {service.benefit}
                    </p>

                    <p className="mt-3 text-[14px] text-slate-custom leading-[1.7]">
                      {service.description}
                    </p>

                    {/* Features */}
                    <div className="mt-auto pt-5 flex flex-wrap gap-2">
                      {service.features.map((feature) => (
                        <span
                          key={feature}
                          className="text-[12px] font-medium tracking-wide text-slate-custom bg-slate-50 px-3 py-1 rounded-full border border-slate-100 group-hover:border-accent-brand/20 group-hover:bg-accent-brand/[0.06] group-hover:text-accent-dark transition-all duration-500"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
