"use client";

import { CalendarDays } from "lucide-react";

export default function TeamMemberCTA({ firstName }: { firstName: string }) {
  return (
    <button
      onClick={() => window.dispatchEvent(new CustomEvent("open-booking"))}
      className="inline-flex items-center gap-2 bg-accent-brand text-white text-[14px] font-semibold rounded-full px-7 py-3 shadow-lg shadow-accent-brand/30 hover:bg-accent-light hover:shadow-xl transition-all duration-500 cursor-pointer"
    >
      <CalendarDays className="h-4 w-4" />
      Prendre RDV avec {firstName}
    </button>
  );
}
