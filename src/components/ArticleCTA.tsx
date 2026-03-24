"use client";

import { CalendarDays } from "lucide-react";

export default function ArticleCTA() {
  return (
    <div className="mt-12 rounded-2xl bg-navy p-8 sm:p-10 text-center">
      <h3 className="font-heading text-2xl sm:text-3xl font-light text-white tracking-tight">
        Besoin d&apos;un accompagnement{" "}
        <span className="italic text-accent-light">personnalisé ?</span>
      </h3>
      <p className="mt-3 text-[15px] text-white/60 max-w-md mx-auto">
        Premier rendez-vous offert. Échangeons sur votre situation.
      </p>
      <button
        onClick={() => window.dispatchEvent(new CustomEvent("open-booking"))}
        className="mt-6 inline-flex items-center gap-2 bg-accent-brand text-white text-[14px] font-semibold rounded-full px-8 py-3.5 hover:bg-accent-light transition-colors cursor-pointer"
      >
        <CalendarDays className="h-4 w-4" />
        Prendre rendez-vous
      </button>
    </div>
  );
}
