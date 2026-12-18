"use client";

// Cómo funciona: 3 pasos con numeración mono.

import { useLanguage } from "@/i18n/LanguageContext";

const HowItWorks = () => {
  const { t } = useLanguage();

  return (
    <section id="como-funciona" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
      <p className="font-mono text-xs tracking-widest text-amber-400/90">{t.howItWorks.eyebrow}</p>
      <h2 className="mt-4 max-w-3xl text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.1]">
        {t.howItWorks.title}
      </h2>

      <ol className="mt-12 sm:mt-14 grid md:grid-cols-3 gap-10">
        {t.howItWorks.steps.map((s) => (
          <li key={s.n} className="border-t border-white/10 pt-6">
            <span className="font-mono text-4xl text-amber-400/90">{s.n}</span>
            <h3 className="mt-5 text-xl font-semibold tracking-tight">{s.title}</h3>
            <p className="mt-3 text-zinc-400 leading-relaxed text-sm">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default HowItWorks;
