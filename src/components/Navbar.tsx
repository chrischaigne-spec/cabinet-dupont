"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Phone,
  LogIn,
  Calculator,
  Landmark,
  Search,
  Users,
  ArrowRight,
  ChevronDown,
} from "lucide-react";
import { siteConfig, navLinks, services } from "@/data/site";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  calculator: Calculator,
  landmark: Landmark,
  search: Search,
  users: Users,
};

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(!isHome);
  const [open, setOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const megaTimeout = useRef<ReturnType<typeof setTimeout>>(null);
  const [mobileExpertiseOpen, setMobileExpertiseOpen] = useState(false);

  const resolveHref = (href: string) =>
    href.startsWith("#") ? (isHome ? href : `/${href}`) : href;

  useEffect(() => {
    const onScroll = () => setScrolled(!isHome || window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleMegaEnter = () => {
    if (megaTimeout.current) clearTimeout(megaTimeout.current);
    setMegaOpen(true);
  };

  const handleMegaLeave = () => {
    megaTimeout.current = setTimeout(() => setMegaOpen(false), 200);
  };

  const textPrimary = scrolled ? "text-navy" : "text-white";
  const textSecondary = scrolled ? "text-slate-custom" : "text-white/70";
  const textHover = scrolled ? "hover:text-navy" : "hover:text-white";
  const logoBoxClass = scrolled
    ? "bg-navy text-white"
    : "bg-white/10 backdrop-blur-md text-white border border-white/10";
  const dividerClass = scrolled ? "bg-slate-200" : "bg-white/20";
  const burgerColor = scrolled ? "text-navy" : "text-white";

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled
          ? "bg-white/95 backdrop-blur-2xl border-b border-slate-200/50 shadow-[0_2px_8px_rgba(0,0,0,0.06)]"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
        {/* Logo */}
        <a
          href={resolveHref("#accueil")}
          className="flex items-center gap-3.5 group"
        >
          <div
            className={`relative flex h-14 w-14 items-center justify-center rounded-xl font-semibold text-sm tracking-widest transition-all duration-500 group-hover:rounded-2xl ${logoBoxClass}`}
          >
            <span className="relative z-10">D</span>
            <span className="text-accent-brand font-bold mx-[-2px] relative z-10">
              /
            </span>
            <span className="relative z-10">A</span>
          </div>
          <div className="hidden sm:block">
            <p
              className={`text-[15px] font-semibold leading-tight tracking-tight transition-colors duration-500 ${textPrimary}`}
            >
              {siteConfig.shortName}
            </p>
            <p
              className={`text-[11px] uppercase tracking-[0.15em] mt-0.5 transition-colors duration-500 ${textSecondary}`}
            >
              Experts-Comptables
            </p>
          </div>
        </a>

        {/* Desktop Nav */}
        <ul className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => {
            if (link.label === "Expertise") {
              return (
                <li
                  key={link.href}
                  className="relative"
                  onMouseEnter={handleMegaEnter}
                  onMouseLeave={handleMegaLeave}
                >
                  <a
                    href={resolveHref(link.href)}
                    className={`inline-flex items-center gap-1 text-[13px] font-medium uppercase tracking-[0.08em] transition-colors duration-300 relative after:absolute after:bottom-[-6px] after:left-0 after:h-[1.5px] after:w-0 after:bg-accent-brand after:transition-all after:duration-500 hover:after:w-full ${textSecondary} ${textHover}`}
                  >
                    {link.label}
                    <ChevronDown
                      className={`h-3 w-3 transition-transform duration-300 ${megaOpen ? "rotate-180" : ""}`}
                    />
                  </a>

                  {/* Mega menu */}
                  <AnimatePresence>
                    {megaOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-1/2 -translate-x-1/2 pt-4"
                      >
                        <div className="w-[calc(100vw-3rem)] max-w-[580px] rounded-2xl bg-white border border-slate-200/80 shadow-xl shadow-navy/[0.08] p-6">
                          {/* Header */}
                          <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-100">
                            <p className="text-[11px] uppercase tracking-[0.2em] text-accent-brand font-semibold">
                              Nos expertises
                            </p>
                            <a
                              href={resolveHref("#services")}
                              className="text-[12px] text-slate-custom hover:text-accent-brand transition-colors flex items-center gap-1"
                            >
                              Voir tout
                              <ArrowRight className="h-3 w-3" />
                            </a>
                          </div>

                          {/* Grid */}
                          <div className="grid grid-cols-2 gap-2">
                            {services.map((service) => {
                              const Icon = iconMap[service.icon];
                              return (
                                <Link
                                  key={service.slug}
                                  href={`/expertise/${service.slug}`}
                                  onClick={() => setMegaOpen(false)}
                                  className="group/item flex items-start gap-4 rounded-xl p-4 transition-all duration-300 hover:bg-accent-brand/[0.05]"
                                >
                                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-brand/10 text-accent-brand group-hover/item:bg-accent-brand group-hover/item:text-white transition-all duration-300 flex-shrink-0">
                                    {Icon && <Icon className="h-4.5 w-4.5" />}
                                  </div>
                                  <div className="min-w-0">
                                    <p className="text-[14px] font-semibold text-navy group-hover/item:text-accent-dark transition-colors">
                                      {service.title}
                                    </p>
                                    <p className="mt-0.5 text-[12px] text-slate-custom leading-snug line-clamp-2">
                                      {service.benefit}
                                    </p>
                                  </div>
                                </Link>
                              );
                            })}
                          </div>

                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            }

            return (
              <li key={link.href}>
                <a
                  href={resolveHref(link.href)}
                  className={`text-[13px] font-medium uppercase tracking-[0.08em] transition-colors duration-300 relative after:absolute after:bottom-[-6px] after:left-0 after:h-[1.5px] after:w-0 after:bg-accent-brand after:transition-all after:duration-500 hover:after:w-full ${textSecondary} ${textHover}`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-5">
          <a
            href="/espace-client"
            className={`flex items-center gap-2 text-[13px] font-medium transition-colors duration-300 ${textSecondary} ${textHover}`}
          >
            <LogIn className="h-3.5 w-3.5" />
            Espace Client
          </a>

          <div
            className={`h-5 w-px transition-colors duration-500 ${dividerClass}`}
          />

          <a
            href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
            className={`flex items-center gap-2 text-[13px] transition-colors duration-300 ${textSecondary} ${textHover}`}
          >
            <Phone className="h-3.5 w-3.5" />
            <span className="hidden xl:inline">{siteConfig.phone}</span>
          </a>

          <button
            onClick={() =>
              window.dispatchEvent(new CustomEvent("open-booking"))
            }
            className={`relative inline-flex items-center justify-center text-[13px] font-semibold rounded-full px-7 py-2.5 transition-all duration-500 cursor-pointer ${
              scrolled
                ? "bg-accent-brand text-white hover:bg-accent-dark hover:shadow-lg hover:shadow-accent-brand/25"
                : "bg-accent-brand text-white hover:bg-accent-light hover:shadow-lg hover:shadow-accent-brand/25"
            }`}
          >
            Prendre RDV
          </button>
        </div>

        {/* Mobile */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            className={`lg:hidden rounded-xl p-3 transition-colors ${burgerColor}`}
          >
            <span className="sr-only">Ouvrir le menu</span>
            <AnimatePresence mode="wait">
              {open ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="h-5 w-5" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu className="h-5 w-5" />
                </motion.div>
              )}
            </AnimatePresence>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-[320px] bg-white/95 backdrop-blur-2xl p-8 border-l border-slate-100"
          >
            <SheetTitle className="font-heading text-2xl text-navy font-light tracking-tight mb-2">
              {siteConfig.shortName}
            </SheetTitle>
            <p className="text-[11px] uppercase tracking-[0.2em] text-slate-custom mb-10">
              Experts-Comptables — Lyon
            </p>

            <nav className="flex flex-col gap-1">
              {navLinks.map((link, i) => {
                if (link.label === "Expertise") {
                  return (
                    <div key={link.href}>
                      <motion.button
                        initial={{ x: 40, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.1 + i * 0.08 }}
                        onClick={() =>
                          setMobileExpertiseOpen(!mobileExpertiseOpen)
                        }
                        className="flex items-center justify-between w-full rounded-xl px-4 py-3.5 text-[15px] font-medium text-navy hover:bg-accent-brand/5 transition-colors duration-300 cursor-pointer"
                      >
                        {link.label}
                        <ChevronDown
                          className={`h-4 w-4 text-slate-custom transition-transform duration-300 ${mobileExpertiseOpen ? "rotate-180" : ""}`}
                        />
                      </motion.button>

                      <AnimatePresence>
                        {mobileExpertiseOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <div className="pl-4 pb-2 space-y-1">
                              {services.map((service) => {
                                const Icon = iconMap[service.icon];
                                return (
                                  <Link
                                    key={service.slug}
                                    href={`/expertise/${service.slug}`}
                                    onClick={() => setOpen(false)}
                                    className="flex items-center gap-3 rounded-lg px-4 py-2.5 hover:bg-accent-brand/5 transition-colors"
                                  >
                                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-brand/10 text-accent-brand flex-shrink-0">
                                      {Icon && (
                                        <Icon className="h-3.5 w-3.5" />
                                      )}
                                    </div>
                                    <div>
                                      <p className="text-[13px] font-medium text-navy">
                                        {service.title}
                                      </p>
                                      <p className="text-[11px] text-slate-custom">
                                        {service.benefit}
                                      </p>
                                    </div>
                                  </Link>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <motion.a
                    key={link.href}
                    href={resolveHref(link.href)}
                    onClick={() => setOpen(false)}
                    initial={{ x: 40, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.1 + i * 0.08 }}
                    className="rounded-xl px-4 py-3.5 text-[15px] font-medium text-navy hover:bg-accent-brand/5 transition-colors duration-300"
                  >
                    {link.label}
                  </motion.a>
                );
              })}
            </nav>

            <div className="mt-10 pt-8 border-t border-slate-100 space-y-4">
              <a
                href="/espace-client"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-4 py-2 text-[13px] font-medium text-slate-custom hover:text-navy transition-colors"
              >
                <LogIn className="h-4 w-4" />
                Espace Client
              </a>
              <a
                href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-3 px-4 py-2 text-[13px] text-slate-custom"
              >
                <Phone className="h-4 w-4" />
                {siteConfig.phone}
              </a>
              <button
                onClick={() => {
                  setOpen(false);
                  window.dispatchEvent(new CustomEvent("open-booking"));
                }}
                className="flex items-center justify-center w-full bg-accent-brand text-white text-[13px] font-semibold rounded-full py-3 hover:bg-accent-dark transition-colors duration-300 cursor-pointer"
              >
                Prendre rendez-vous
              </button>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </motion.header>
  );
}
