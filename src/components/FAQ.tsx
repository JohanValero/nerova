"use client";

// Preguntas frecuentes: layout editorial 4/8 con acordeón.

import { useState } from "react";
import Link from "next/link";
import { FiPlus } from "react-icons/fi";
import { useLanguage } from "@/i18n/LanguageContext";

const FAQ = () => {
  const [open, setOpen] = useState<number | null>(0);
  const { t } = useLanguage();

  return (
    <section id="faq" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 grid lg:grid-cols-12 gap-10">
      <div className="lg:col-span-4">
        <p className="font-mono text-xs tracking-widest text-amber-400/90">{t.faq.eyebrow}</p>
        <h2 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.1]">{t.faq.title}</h2>
        <p className="mt-4 text-zinc-400 text-sm">{t.faq.moreLabel}</p>
        <Link href="#contact" className="mt-2 inline-block text-sm text-white underline underline-offset-4 hover:text-zinc-300">
          {t.faq.moreCta}
        </Link>
      </div>

      <div className="lg:col-span-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
        {t.faq.items.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q}>
              <h3>
                <button
                  type="button"
                  id={`faq-btn-${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="min-h-[56px] flex w-full items-center justify-between gap-4 py-5 text-left font-medium hover:text-white transition-colors"
                >
                  <span>{f.q}</span>
                  <FiPlus
                    aria-hidden="true"
                    className={`shrink-0 text-zinc-400 transition-transform duration-200 ${isOpen ? "rotate-45 text-amber-400" : ""}`}
                  />
                </button>
              </h3>
              {isOpen && (
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-btn-${i}`}
                  className="pb-5 pr-4 sm:pr-8 text-sm text-zinc-400 leading-relaxed"
                >
                  {f.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default FAQ;
