"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarDays, Phone } from "lucide-react";
import BookingModal from "@/components/BookingModal";
import { siteConfig } from "@/data/site";

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const footer = document.getElementById("contact");
    let footerVisible = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        footerVisible = entry.isIntersecting;
        updateVisibility();
      },
      { threshold: 0.1 }
    );

    if (footer) observer.observe(footer);

    const updateVisibility = () => {
      setVisible(window.scrollY > 600 && !footerVisible);
    };

    const onScroll = () => updateVisibility();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const handler = () => setModalOpen(true);
    window.addEventListener("open-booking", handler);
    return () => window.removeEventListener("open-booking", handler);
  }, []);

  return (
    <>
      <AnimatePresence>
        {visible && !modalOpen && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-40 flex flex-col items-center gap-3"
            style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
          >
            <motion.a
              href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-white text-accent-brand shadow-lg shadow-navy/10 border border-slate-200/80 transition-shadow hover:shadow-xl cursor-pointer"
              aria-label="Nous appeler"
            >
              <Phone className="h-4.5 w-4.5" />
              <span className="absolute right-full mr-3 whitespace-nowrap rounded-lg bg-navy px-3 py-1.5 text-[12px] font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                Appeler directement
              </span>
            </motion.a>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setModalOpen(true)}
              className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-accent-brand text-white shadow-lg shadow-accent-brand/30 transition-shadow hover:shadow-xl hover:shadow-accent-brand/40 cursor-pointer"
              aria-label="Prendre rendez-vous"
            >
              <CalendarDays className="h-5 w-5" />
              <span className="absolute right-full mr-3 whitespace-nowrap rounded-lg bg-navy px-3 py-1.5 text-[12px] font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                Prendre rendez-vous
              </span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <BookingModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
