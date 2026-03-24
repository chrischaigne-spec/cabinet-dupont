"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const clients = [
  { name: "Sanofi", logo: "/logos/sanofi.svg" },
  { name: "Renault Trucks", logo: "/logos/renault-trucks.svg" },
  { name: "Biomérieux", logo: "/logos/biomerieux.svg" },
  { name: "Groupe SEB", logo: "/logos/groupe-seb.svg" },
  { name: "April", logo: "/logos/april.svg" },
  { name: "GL Events", logo: "/logos/gl-events.svg" },
  { name: "Boiron", logo: "/logos/boiron.svg" },
  { name: "Cegid", logo: "/logos/cegid.svg" },
  { name: "Esker", logo: "/logos/esker.svg" },
];

export default function TrustedBy() {
  const doubled = [...clients, ...clients];

  return (
    <section className="py-14 lg:py-20 bg-[#F8F9FB] overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-center text-[12px] uppercase tracking-[0.25em] text-accent-dark font-semibold mb-4">
          Ils nous font confiance
        </p>
        <h2 className="text-center font-heading text-3xl sm:text-4xl font-light tracking-tight text-navy mb-12">
          +500 entreprises lyonnaises{" "}
          <span className="italic text-accent-dark">accompagnées.</span>
        </h2>

        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-20 sm:w-32 lg:w-48 bg-gradient-to-r from-[#F8F9FB] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 sm:w-32 lg:w-48 bg-gradient-to-l from-[#F8F9FB] to-transparent z-10 pointer-events-none" />

          <div className="flex items-center motion-safe:animate-scroll-x">
            {doubled.map((client, i) => (
              <div
                key={`${client.name}-${i}`}
                className="flex-shrink-0 flex items-center justify-center mx-6 sm:mx-10 lg:mx-14"
              >
                <Image
                  src={client.logo}
                  alt={client.name}
                  width={140}
                  height={56}
                  className="h-8 sm:h-10 lg:h-14 w-auto object-contain grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                  unoptimized
                />
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
