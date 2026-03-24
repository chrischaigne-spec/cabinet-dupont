"use client";

import { useState } from "react";
import {
  LayoutDashboard,
  FileText,
  Upload,
  MessageSquare,
  CalendarDays,
  Bell,
  Search,
  ChevronRight,
  Download,
  Clock,
  CheckCircle2,
  AlertCircle,
  User,
  LogOut,
  FolderOpen,
  TrendingUp,
  Receipt,
  FileCheck,
} from "lucide-react";

const sidebarLinks = [
  { label: "Tableau de bord", icon: LayoutDashboard, active: true },
  { label: "Documents", icon: FolderOpen, active: false },
  { label: "Factures", icon: Receipt, active: false },
  { label: "Messagerie", icon: MessageSquare, active: false, badge: 2 },
  { label: "Rendez-vous", icon: CalendarDays, active: false },
];

const recentDocuments = [
  {
    name: "Bilan 2025 — Version définitive",
    type: "PDF",
    date: "18 mars 2026",
    status: "signed",
  },
  {
    name: "Déclaration TVA — T1 2026",
    type: "PDF",
    date: "15 mars 2026",
    status: "pending",
  },
  {
    name: "Bulletins de paie — Février 2026",
    type: "ZIP",
    date: "5 mars 2026",
    status: "signed",
  },
  {
    name: "Avis d'imposition IS 2025",
    type: "PDF",
    date: "28 février 2026",
    status: "signed",
  },
  {
    name: "Prévisionnel 2026-2028",
    type: "XLSX",
    date: "20 février 2026",
    status: "draft",
  },
];

const messages = [
  {
    from: "Marie Laurent",
    subject: "Déclaration TVA T1 — à signer",
    time: "Il y a 2h",
    unread: true,
  },
  {
    from: "Claire Moreau",
    subject: "Rappel : pièces manquantes février",
    time: "Hier",
    unread: true,
  },
  {
    from: "Philippe Dupont",
    subject: "Point annuel — synthèse",
    time: "12 mars",
    unread: false,
  },
];

const stats = [
  { label: "Documents", value: "47", sub: "cette année", icon: FileText, color: "bg-accent-brand/10 text-accent-brand" },
  { label: "En attente", value: "2", sub: "à signer", icon: AlertCircle, color: "bg-amber-50 text-amber-600" },
  { label: "Prochain RDV", value: "24 mars", sub: "10h30 — Marie L.", icon: CalendarDays, color: "bg-blue-50 text-blue-600" },
  { label: "Résultat net", value: "+12%", sub: "vs N-1", icon: TrendingUp, color: "bg-emerald-50 text-emerald-600" },
];

export default function EspaceClientContent() {
  const [activeTab] = useState("Tableau de bord");

  return (
    <div className="flex min-h-screen pt-20 lg:pt-[84px]">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-navy text-white border-r border-navy-light">
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-brand/20 text-accent-light text-sm font-semibold">
              MR
            </div>
            <div>
              <p className="text-[14px] font-medium">Marc Renaud</p>
              <p className="text-[12px] text-white/50">BTP Renaud & Fils</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {sidebarLinks.map((link) => {
            const Icon = link.icon;
            return (
              <button
                key={link.label}
                className={`w-full flex items-center gap-3 rounded-xl px-4 py-3 text-[14px] font-medium transition-colors cursor-pointer ${
                  link.label === activeTab
                    ? "bg-accent-brand/20 text-accent-light"
                    : "text-white/60 hover:text-white hover:bg-white/5"
                }`}
              >
                <Icon className="h-4.5 w-4.5" />
                {link.label}
                {link.badge && (
                  <span className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-accent-brand text-[11px] font-bold text-white">
                    {link.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <button className="w-full flex items-center gap-3 rounded-xl px-4 py-3 text-[13px] text-white/40 hover:text-white/70 transition-colors cursor-pointer">
            <LogOut className="h-4 w-4" />
            Déconnexion
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 bg-[#F8F9FB]">
        {/* Top bar */}
        <div className="bg-white border-b border-slate-200/80 px-6 lg:px-10 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-[20px] font-semibold text-navy">
                Bonjour Marc 👋
              </h1>
              <p className="text-[13px] text-slate-custom mt-0.5">
                Voici un résumé de votre activité comptable.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative hidden sm:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-custom" />
                <input
                  type="text"
                  placeholder="Rechercher un document..."
                  className="pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-[13px] w-64 focus:border-accent-brand focus:ring-2 focus:ring-accent-brand/20 outline-none"
                />
              </div>
              <button className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-custom hover:bg-slate-50 transition-colors cursor-pointer">
                <Bell className="h-4 w-4" />
                <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-accent-brand text-[10px] font-bold text-white flex items-center justify-center">
                  3
                </span>
              </button>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy text-white text-[12px] font-semibold lg:hidden">
                <User className="h-4 w-4" />
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 lg:p-10">
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-white border border-slate-200/80 p-5"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${stat.color}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="text-[12px] font-medium text-slate-custom uppercase tracking-wider">
                      {stat.label}
                    </span>
                  </div>
                  <p className="text-[24px] font-semibold text-navy tracking-tight">
                    {stat.value}
                  </p>
                  <p className="text-[12px] text-slate-custom mt-0.5">
                    {stat.sub}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Documents */}
            <div className="lg:col-span-2 rounded-2xl bg-white border border-slate-200/80">
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                <h2 className="text-[15px] font-semibold text-navy">
                  Documents récents
                </h2>
                <button className="text-[13px] text-accent-dark hover:text-accent-brand transition-colors flex items-center gap-1 cursor-pointer">
                  Voir tout <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="divide-y divide-slate-100">
                {recentDocuments.map((doc) => (
                  <div
                    key={doc.name}
                    className="flex items-center gap-4 px-6 py-4 hover:bg-slate-50/50 transition-colors"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-custom flex-shrink-0">
                      <FileCheck className="h-4.5 w-4.5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[14px] font-medium text-navy truncate">
                        {doc.name}
                      </p>
                      <p className="text-[12px] text-slate-custom mt-0.5">
                        {doc.type} — {doc.date}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      {doc.status === "signed" && (
                        <span className="flex items-center gap-1 text-[12px] font-medium text-emerald-600">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Signé
                        </span>
                      )}
                      {doc.status === "pending" && (
                        <span className="flex items-center gap-1 text-[12px] font-medium text-amber-600">
                          <AlertCircle className="h-3.5 w-3.5" />
                          À signer
                        </span>
                      )}
                      {doc.status === "draft" && (
                        <span className="flex items-center gap-1 text-[12px] font-medium text-slate-custom">
                          <Clock className="h-3.5 w-3.5" />
                          Brouillon
                        </span>
                      )}
                      <button className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-slate-100 text-slate-custom transition-colors cursor-pointer">
                        <Download className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Upload zone */}
              <div className="px-6 py-4 border-t border-slate-100">
                <div className="flex items-center justify-center gap-3 rounded-xl border-2 border-dashed border-slate-200 py-6 text-slate-custom hover:border-accent-brand/40 hover:text-accent-dark transition-colors cursor-pointer">
                  <Upload className="h-5 w-5" />
                  <span className="text-[14px] font-medium">
                    Déposer des documents
                  </span>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="rounded-2xl bg-white border border-slate-200/80">
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                <h2 className="text-[15px] font-semibold text-navy">
                  Messagerie
                </h2>
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-accent-brand text-[11px] font-bold text-white px-1.5">
                  2
                </span>
              </div>
              <div className="divide-y divide-slate-100">
                {messages.map((msg) => (
                  <div
                    key={msg.subject}
                    className={`px-6 py-4 hover:bg-slate-50/50 transition-colors cursor-pointer ${
                      msg.unread ? "bg-accent-brand/[0.03]" : ""
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <p className={`text-[13px] ${msg.unread ? "font-semibold text-navy" : "font-medium text-slate-custom"}`}>
                        {msg.from}
                      </p>
                      <span className="text-[11px] text-slate-custom">
                        {msg.time}
                      </span>
                    </div>
                    <p className={`text-[13px] truncate ${msg.unread ? "text-navy" : "text-slate-custom"}`}>
                      {msg.subject}
                    </p>
                  </div>
                ))}
              </div>
              <div className="px-6 py-4 border-t border-slate-100">
                <button className="w-full flex items-center justify-center gap-2 text-[13px] font-medium text-accent-dark hover:text-accent-brand transition-colors cursor-pointer">
                  <MessageSquare className="h-3.5 w-3.5" />
                  Nouveau message
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
