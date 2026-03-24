"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CalendarDays, Clock, CheckCircle2 } from "lucide-react";

const timeSlots = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00",
];

function getNextBusinessDays(count: number) {
  const days: Date[] = [];
  const date = new Date();
  while (days.length < count) {
    date.setDate(date.getDate() + 1);
    const dow = date.getDay();
    if (dow !== 0 && dow !== 6) {
      days.push(new Date(date));
    }
  }
  return days;
}

const formatDay = (d: Date) =>
  d.toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "short" });

const PHONE_REGEX = /^(?:(?:\+33|0)\s?[1-9])(?:[\s.-]?\d{2}){4}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
}

export default function BookingModal({ open, onClose }: BookingModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const modalRef = useRef<HTMLDivElement>(null);

  const days = getNextBusinessDays(10);

  const reset = () => {
    setStep(1);
    setSelectedDate("");
    setSelectedTime("");
    setForm({ name: "", email: "", phone: "", message: "" });
    setErrors({});
  };

  const handleClose = useCallback(() => {
    onClose();
    setTimeout(reset, 300);
  }, [onClose]);

  // Escape key handler
  useEffect(() => {
    if (!open) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [open, handleClose]);

  // Focus trap
  useEffect(() => {
    if (!open || !modalRef.current) return;
    const modal = modalRef.current;
    const focusable = modal.querySelectorAll<HTMLElement>(
      'button, [href], input, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (focusable.length > 0) focusable[0].focus();

    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", handleTab);
    return () => document.removeEventListener("keydown", handleTab);
  }, [open, step]);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (form.name.trim().length < 2) errs.name = "Veuillez indiquer votre nom complet";
    if (!EMAIL_REGEX.test(form.email)) errs.email = "Adresse email invalide";
    if (!PHONE_REGEX.test(form.phone.replace(/\s/g, "").replace(/[.-]/g, ""))) {
      // Simplified: just check length for French phone
      const digits = form.phone.replace(/\D/g, "");
      if (digits.length < 10) errs.phone = "Numéro de téléphone invalide (10 chiffres)";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) setStep(3);
  };

  const steps = [
    { num: 1, label: "Date" },
    { num: 2, label: "Coordonnées" },
    { num: 3, label: "Confirmation" },
  ];

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={handleClose}
            className="fixed inset-0 z-50 bg-navy-dark/60 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-label="Prendre rendez-vous"
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-4 bottom-4 top-auto z-50 max-h-[85vh] overflow-y-auto rounded-2xl bg-white shadow-2xl sm:inset-auto sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:w-full sm:max-w-lg"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between bg-white px-6 pt-6 pb-4 border-b border-slate-100">
              <div>
                <h2 className="font-heading text-2xl font-medium text-navy tracking-tight">
                  Prendre rendez-vous
                </h2>
                <p className="text-[13px] text-slate-custom mt-1">
                  {step === 1 && "Choisissez une date et un créneau"}
                  {step === 2 && "Vos coordonnées"}
                  {step === 3 && "Rendez-vous confirmé"}
                </p>
              </div>
              <button
                onClick={handleClose}
                className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-slate-100 transition-colors text-slate-custom cursor-pointer"
                aria-label="Fermer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Step indicator */}
            <div className="flex items-center justify-center gap-2 px-6 pt-4">
              {steps.map((s, i) => (
                <div key={s.num} className="flex items-center gap-2">
                  <div
                    className={`flex h-7 w-7 items-center justify-center rounded-full text-[12px] font-semibold transition-colors ${
                      step >= s.num
                        ? "bg-accent-brand text-white"
                        : "bg-slate-100 text-slate-custom"
                    }`}
                  >
                    {step > s.num ? "✓" : s.num}
                  </div>
                  <span className={`text-[12px] font-medium hidden sm:inline ${
                    step >= s.num ? "text-navy" : "text-slate-custom"
                  }`}>
                    {s.label}
                  </span>
                  {i < steps.length - 1 && (
                    <div className={`w-8 h-px mx-1 ${step > s.num ? "bg-accent-brand" : "bg-slate-200"}`} />
                  )}
                </div>
              ))}
            </div>

            <div className="p-6">
              <AnimatePresence mode="wait">
                {/* Step 1 — Date & Time */}
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="mb-6">
                      <label className="flex items-center gap-2 text-[13px] font-semibold text-navy mb-3">
                        <CalendarDays className="h-4 w-4 text-accent-brand" />
                        Date
                      </label>
                      <div className="relative">
                        <div className="absolute right-0 top-0 bottom-2 w-8 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
                        <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1">
                          {days.map((d) => {
                            const key = d.toISOString().split("T")[0];
                            const active = selectedDate === key;
                            return (
                              <button
                                key={key}
                                onClick={() => setSelectedDate(key)}
                                className={`flex-shrink-0 rounded-xl px-4 py-2.5 text-[13px] font-medium border transition-all duration-300 cursor-pointer ${
                                  active
                                    ? "bg-accent-brand text-white border-accent-brand shadow-md shadow-accent-brand/20"
                                    : "bg-white text-slate-custom border-slate-200 hover:border-accent-brand/40"
                                }`}
                              >
                                {formatDay(d)}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    <div className="mb-8">
                      <label className="flex items-center gap-2 text-[13px] font-semibold text-navy mb-3">
                        <Clock className="h-4 w-4 text-accent-brand" />
                        Créneau horaire
                      </label>
                      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                        {timeSlots.map((t) => {
                          const active = selectedTime === t;
                          return (
                            <button
                              key={t}
                              onClick={() => setSelectedTime(t)}
                              className={`rounded-lg px-3 py-2 text-[13px] font-medium border transition-all duration-300 cursor-pointer ${
                                active
                                  ? "bg-accent-brand text-white border-accent-brand shadow-md shadow-accent-brand/20"
                                  : "bg-white text-slate-custom border-slate-200 hover:border-accent-brand/40"
                              }`}
                            >
                              {t}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <button
                      onClick={() => selectedDate && selectedTime && setStep(2)}
                      disabled={!selectedDate || !selectedTime}
                      className="w-full bg-accent-brand text-white text-[14px] font-semibold rounded-full py-3.5 transition-all duration-300 hover:bg-accent-dark disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    >
                      Continuer
                    </button>
                  </motion.div>
                )}

                {/* Step 2 — Contact form */}
                {step === 2 && (
                  <motion.form
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.25 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-4"
                  >
                    <div className="flex items-center gap-3 bg-accent-subtle rounded-xl p-3 mb-6">
                      <CalendarDays className="h-4 w-4 text-accent-brand flex-shrink-0" />
                      <p className="text-[13px] text-accent-dark font-medium">
                        {selectedDate &&
                          new Date(selectedDate).toLocaleDateString("fr-FR", {
                            weekday: "long",
                            day: "numeric",
                            month: "long",
                          })}{" "}
                        à {selectedTime}
                      </p>
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="ml-auto text-[12px] text-accent-brand hover:underline cursor-pointer"
                      >
                        Modifier
                      </button>
                    </div>

                    <div>
                      <label className="text-[13px] font-medium text-navy mb-1.5 block">
                        Nom complet
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => { setForm({ ...form, name: e.target.value }); setErrors({ ...errors, name: "" }); }}
                        className={`w-full rounded-xl border px-4 py-3 text-[14px] text-navy placeholder:text-slate-300 focus:border-accent-brand focus:ring-2 focus:ring-accent-brand/20 outline-none transition-all ${errors.name ? "border-red-400" : "border-slate-200"}`}
                        placeholder="Jean Dupont"
                      />
                      {errors.name && <p className="mt-1 text-[12px] text-red-500">{errors.name}</p>}
                    </div>

                    <div>
                      <label className="text-[13px] font-medium text-navy mb-1.5 block">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => { setForm({ ...form, email: e.target.value }); setErrors({ ...errors, email: "" }); }}
                        className={`w-full rounded-xl border px-4 py-3 text-[14px] text-navy placeholder:text-slate-300 focus:border-accent-brand focus:ring-2 focus:ring-accent-brand/20 outline-none transition-all ${errors.email ? "border-red-400" : "border-slate-200"}`}
                        placeholder="jean@entreprise.fr"
                      />
                      {errors.email && <p className="mt-1 text-[12px] text-red-500">{errors.email}</p>}
                    </div>

                    <div>
                      <label className="text-[13px] font-medium text-navy mb-1.5 block">
                        Téléphone
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => { setForm({ ...form, phone: e.target.value }); setErrors({ ...errors, phone: "" }); }}
                        className={`w-full rounded-xl border px-4 py-3 text-[14px] text-navy placeholder:text-slate-300 focus:border-accent-brand focus:ring-2 focus:ring-accent-brand/20 outline-none transition-all ${errors.phone ? "border-red-400" : "border-slate-200"}`}
                        placeholder="06 12 34 56 78"
                      />
                      {errors.phone && <p className="mt-1 text-[12px] text-red-500">{errors.phone}</p>}
                    </div>

                    <div>
                      <label className="text-[13px] font-medium text-navy mb-1.5 block">
                        Objet du rendez-vous{" "}
                        <span className="text-slate-custom font-normal">(facultatif)</span>
                      </label>
                      <textarea
                        rows={3}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 px-4 py-3 text-[14px] text-navy placeholder:text-slate-300 focus:border-accent-brand focus:ring-2 focus:ring-accent-brand/20 outline-none transition-all resize-none"
                        placeholder="Création d'entreprise, bilan annuel..."
                      />
                    </div>

                    <div className="flex gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="flex-1 border border-slate-200 text-slate-custom text-[14px] font-medium rounded-full py-3.5 hover:bg-slate-50 transition-colors cursor-pointer"
                      >
                        Retour
                      </button>
                      <button
                        type="submit"
                        className="flex-[2] bg-accent-brand text-white text-[14px] font-semibold rounded-full py-3.5 hover:bg-accent-dark transition-colors cursor-pointer"
                      >
                        Confirmer le rendez-vous
                      </button>
                    </div>
                  </motion.form>
                )}

                {/* Step 3 — Confirmation */}
                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                    className="text-center py-8"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.15 }}
                      className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent-brand/10 mb-6"
                    >
                      <CheckCircle2 className="h-8 w-8 text-accent-brand" />
                    </motion.div>
                    <h3 className="font-heading text-2xl font-medium text-navy">
                      Rendez-vous confirmé !
                    </h3>
                    <p className="mt-3 text-[14px] text-slate-custom leading-relaxed max-w-sm mx-auto">
                      Merci {form.name.split(" ")[0]}. Notre équipe vous recontacte
                      sous 24h à <strong className="text-navy">{form.email}</strong> pour confirmer votre créneau du{" "}
                      <strong className="text-navy">
                        {selectedDate &&
                          new Date(selectedDate).toLocaleDateString("fr-FR", {
                            weekday: "long",
                            day: "numeric",
                            month: "long",
                          })}
                      </strong>{" "}
                      à <strong className="text-navy">{selectedTime}</strong>.
                    </p>
                    <button
                      onClick={handleClose}
                      className="mt-8 bg-accent-brand text-white text-[14px] font-semibold rounded-full px-8 py-3.5 hover:bg-accent-dark transition-colors cursor-pointer"
                    >
                      Fermer
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
