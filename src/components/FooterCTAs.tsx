"use client";

import { Phone, CalendarDays } from "lucide-react";
import { siteConfig } from "@/data/site";

export default function FooterCTAs() {
  return (
    <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
      <button
        onClick={() => window.dispatchEvent(new CustomEvent("open-booking"))}
        className="inline-flex items-center gap-2.5 bg-accent-brand text-white text-[14px] font-semibold rounded-full px-8 py-3.5 transition-all duration-500 hover:bg-accent-light hover:shadow-lg hover:shadow-accent-brand/25 cursor-pointer"
      >
        <CalendarDays className="h-4 w-4" />
        Prendre rendez-vous
      </button>
      <a
        href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
        className="inline-flex items-center gap-2 text-[14px] text-white/60 hover:text-white border border-white/10 rounded-full px-8 py-3.5 transition-all duration-500 hover:border-white/25"
      >
        <Phone className="h-4 w-4" />
        {siteConfig.phone}
      </a>
    </div>
  );
}
