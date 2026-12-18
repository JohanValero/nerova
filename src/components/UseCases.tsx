"use client";

// Casos de uso con segmented control horizontalmente desplazable en móvil.

import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

const UseCases = () => {
  const [active, setActive] = useState(0);
  const { t } = useLanguage();
  const c = t.useCases.cases[active] ?? t.useCases.cases[0];

  return (
    <section id="casos-de-uso" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
      <p className="font-mono text-xs tracking-widest text-amber-400/90">{t.useCases.eyebrow}</p>
      <h2 className="mt-4 max-w-3xl text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.1]">
        {t.useCases.title}
      </h2>

      <div
        role="tablist"
        aria-label={t.useCases.tablistAria}
        className="mt-8 sm:mt-10 flex sm:inline-flex flex-nowrap sm:flex-wrap gap-1 overflow-x-auto no-scrollbar rounded-full border border-white/[0.08] bg-studioSurface p-1"
      >
        {t.useCases.cases.map((x, i) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            id={`tab-${x.id}`}
            aria-selected={i === active}
            aria-controls={`panel-${x.id}`}
            onClick={() => setActive(i)}
            className={`min-h-[40px] shrink-0 rounded-full px-4 py-2 text-sm transition-colors whitespace-nowrap ${
              i === active ? "bg-studioInk text-studioBlack font-medium" : "text-zinc-400 hover:text-white"
            }`}
          >
            {x.tab}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`panel-${c.id}`}
        aria-labelledby={`tab-${c.id}`}
        className="mt-8 sm:mt-10 grid lg:grid-cols-12 gap-8 sm:gap-10"
      >
        <div className="lg:col-span-5 space-y-6">
          <span className="font-mono text-[11px] tracking-widest text-zinc-500">{c.audience}</span>
          {[
            [t.useCases.challengeHeading, c.challenge],
            [t.useCases.helpHeading, c.help],
            [t.useCases.resultHeading, c.result],
          ].map(([h, text]) => (
            <div key={h} className="border-t border-white/10 pt-4">
              <h3 className="font-medium text-studioInk">{h}</h3>
              <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-white/[0.12] bg-[#0D0D10] p-6 sm:p-8 flex flex-col justify-center">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-widest text-zinc-500">
            <span>
              {t.useCases.sourcePrefix} · {c.source.toUpperCase()}
            </span>
            <span>
              {t.useCases.langPrefix} · {c.lang}
            </span>
          </div>
          <p className="mt-6 border-l-2 border-amber-400 pl-4 text-lg sm:text-2xl text-white leading-snug">{c.line}</p>
        </div>
      </div>
    </section>
  );
};

export default UseCases;
