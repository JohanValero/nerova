"use client";

// Formulario de contacto (Formspree) con interés preseleccionable.

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

type Props = { preselectedInterest?: string };

const EMPTY = { name: "", email: "", company: "", phone: "", message: "", interest: "" };

const inputClass =
  "w-full min-h-[46px] rounded-xl border border-white/[0.12] bg-[#08080A] px-3.5 py-3 text-white placeholder:text-zinc-500 focus:border-amber-400/60 focus:outline-none transition-colors";

const Contact = ({ preselectedInterest }: Props) => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState(EMPTY);
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (preselectedInterest) {
      setFormData((prev) => ({ ...prev, interest: preselectedInterest }));
    }
  }, [preselectedInterest]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response = await fetch("https://formspree.io/f/mblkordq", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setStatus({ ok: true, text: t.contact.statusOk });
        setFormData(EMPTY);
      } else {
        setStatus({ ok: false, text: t.contact.statusError });
      }
    } catch {
      setStatus({ ok: false, text: t.contact.statusNetwork });
    }
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setStatus(null), 7000);
    setIsLoading(false);
  };

  return (
    <section id="contact" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
      <div className="grid lg:grid-cols-5 gap-8 studio-card rounded-3xl p-6 sm:p-10">
        <div className="lg:col-span-2">
          <p className="font-mono text-xs tracking-widest text-amber-400/90">{t.contact.eyebrow}</p>
          <h2 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.1]">{t.contact.title}</h2>
          <ul className="mt-6 space-y-4 text-sm text-zinc-300 leading-relaxed">
            {t.contact.bullets.map((b) => (
              <li key={b} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-amber-400/80 shrink-0" aria-hidden="true" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="lg:col-span-3 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-1">
            <label htmlFor="name" className="block mb-1.5 text-sm text-zinc-300">
              {t.contact.fields.name}
            </label>
            <input id="name" type="text" name="name" required autoComplete="name" className={inputClass} value={formData.name} onChange={handleChange} />
          </div>
          <div className="sm:col-span-1">
            <label htmlFor="email" className="block mb-1.5 text-sm text-zinc-300">
              {t.contact.fields.email}
            </label>
            <input id="email" type="email" name="email" required autoComplete="email" className={inputClass} value={formData.email} onChange={handleChange} />
          </div>
          <div className="sm:col-span-1">
            <label htmlFor="company" className="block mb-1.5 text-sm text-zinc-300">
              {t.contact.fields.company}
            </label>
            <input id="company" type="text" name="company" autoComplete="organization" className={inputClass} value={formData.company} onChange={handleChange} />
          </div>
          <div className="sm:col-span-1">
            <label htmlFor="phone" className="block mb-1.5 text-sm text-zinc-300">
              {t.contact.fields.phone}
            </label>
            <input id="phone" type="tel" name="phone" autoComplete="tel" className={inputClass} value={formData.phone} onChange={handleChange} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="interest" className="block mb-1.5 text-sm text-zinc-300">
              {t.contact.fields.interest}
            </label>
            <select id="interest" name="interest" required className={inputClass} value={formData.interest} onChange={handleChange}>
              <option value="" disabled>
                {t.contact.fields.interestPlaceholder}
              </option>
              {t.contact.interests.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="message" className="block mb-1.5 text-sm text-zinc-300">
              {t.contact.fields.message}
            </label>
            <textarea id="message" name="message" rows={5} className={inputClass} value={formData.message} onChange={handleChange} />
          </div>

          <div className="sm:col-span-2 flex flex-col gap-3">
            <button
              type="submit"
              disabled={isLoading}
              className="min-h-[48px] rounded-full bg-studioInk px-6 py-3 font-medium text-studioBlack hover:bg-white disabled:opacity-60 transition-colors"
            >
              {isLoading ? t.contact.submitLoading : t.contact.submitIdle}
            </button>
            {status && (
              <p role="status" className={`text-sm font-medium ${status.ok ? "text-amber-300" : "text-red-400"}`}>
                {status.text}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;
