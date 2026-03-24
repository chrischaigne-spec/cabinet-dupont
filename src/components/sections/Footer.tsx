"use client";

import { usePathname } from "next/navigation";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock, ArrowUpRight, Linkedin, ExternalLink } from "lucide-react";
import { siteConfig, navLinks } from "@/data/site";
import FooterCTAs from "@/components/FooterCTAs";

export default function Footer() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const resolveHref = (href: string) =>
    href.startsWith("#") ? (isHome ? href : `/${href}`) : href;
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="relative bg-navy text-white overflow-hidden scroll-mt-24"
    >
      {/* Brand diagonal accent */}
      <div className="absolute -right-20 top-0 w-40 h-full opacity-[0.08] pointer-events-none">
        <svg
          viewBox="0 0 160 1000"
          fill="none"
          className="h-full w-full"
          preserveAspectRatio="none"
        >
          <path d="M160 0 L40 1000 L0 1000 L120 0 Z" fill="#14B8A6" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
        {/* Top section — CTA */}
        <div className="text-center mb-14">
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight">
            Parlons de{" "}
            <span className="italic text-accent-light">votre projet.</span>
          </h2>
          <p className="mt-5 text-[16px] text-slate-light/70 max-w-md mx-auto leading-relaxed">
            Première consultation offerte. Prenez rendez-vous et construisons
            ensemble votre stratégie financière et comptable.
          </p>
          <FooterCTAs />
        </div>

        {/* Cabinet photo */}
        <div className="relative h-48 sm:h-56 lg:h-64 rounded-2xl overflow-hidden mb-14 border border-white/10">
          <Image
            src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&h=500&fit=crop&q=80"
            alt="Cabinet Dupont & Associés — Bureaux à Lyon"
            fill
            className="object-cover opacity-60"
            sizes="(max-width: 1280px) 100vw, 1200px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/60 to-navy/30" />
          <div className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8">
            <p className="text-[11px] uppercase tracking-[0.2em] text-accent-light font-semibold mb-1">
              Nos bureaux
            </p>
            <p className="text-[15px] text-white font-medium">
              {siteConfig.address.street}, {siteConfig.address.zip} {siteConfig.address.city}
            </p>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3.5">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-accent-brand/20 text-accent-light font-semibold text-sm tracking-widest">
                D<span className="text-accent-brand font-bold">/</span>A
              </div>
              <div>
                <p className="text-[15px] font-semibold leading-tight">
                  {siteConfig.shortName}
                </p>
                <p className="text-[11px] uppercase tracking-[0.15em] text-white/50 mt-0.5">
                  Experts-Comptables
                </p>
              </div>
            </div>
            <p className="mt-5 text-[13px] text-white/60 leading-[1.8] max-w-xs">
              Votre partenaire de confiance pour la gestion comptable, fiscale
              et sociale de votre entreprise à Lyon.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-light mb-6">
              Navigation
            </h3>
            <ul className="space-y-3.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={resolveHref(link.href)}
                    className="inline-flex items-center gap-1.5 text-[13px] text-white/60 hover:text-white transition-colors duration-300 group"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-light mb-6">
              Coordonnées
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-accent-light mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-[13px] text-white/60 leading-relaxed">
                    {siteConfig.address.street}
                    <br />
                    {siteConfig.address.zip} {siteConfig.address.city}
                  </span>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${siteConfig.geo.lat},${siteConfig.geo.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 mt-1.5 text-[12px] text-accent-light hover:text-white transition-colors"
                  >
                    <ExternalLink className="h-3 w-3" />
                    Voir sur Google Maps
                  </a>
                </div>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 text-[13px] text-white/60 hover:text-white transition-colors duration-300"
                >
                  <Phone className="h-4 w-4 text-accent-light flex-shrink-0" />
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-3 text-[13px] text-white/60 hover:text-white transition-colors duration-300"
                >
                  <Mail className="h-4 w-4 text-accent-light flex-shrink-0" />
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-light mb-6">
              Horaires
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Clock className="h-4 w-4 text-accent-light mt-0.5 flex-shrink-0" />
                <div className="text-[13px] text-white/60">
                  <p>Lundi — Vendredi</p>
                  <p className="font-medium text-white/80 mt-0.5">
                    8h30 — 18h30
                  </p>
                </div>
              </li>
              <li className="text-[13px] text-white/45 pl-7">
                <p>Samedi — Dimanche</p>
                <p className="mt-0.5">Fermé</p>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        {/* Social */}
        <div className="mt-12 flex items-center justify-center gap-4">
          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/50 hover:text-white hover:border-white/25 transition-all duration-300"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-4 w-4" />
          </a>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[12px] text-white/50">
            &copy; {currentYear} {siteConfig.name}. Tous droits réservés.
          </p>
          <div className="flex gap-8">
            <a
              href="/mentions-legales"
              className="text-[12px] text-white/50 hover:text-white/80 transition-colors duration-300"
            >
              Mentions légales
            </a>
            <a
              href="/confidentialite"
              className="text-[12px] text-white/50 hover:text-white/80 transition-colors duration-300"
            >
              Confidentialité
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
