"use client";

// Privacidad por arquitectura.

import { useLanguage } from "@/i18n/LanguageContext";

const EcosystemPrivacy = () => {
  const { t } = useLanguage();

  return (
    <section id="privacidad" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
      <p className="font-mono text-xs tracking-widest text-amber-400/90">{t.privacy.eyebrow}</p>
      <h2 className="mt-4 max-w-3xl text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.1]">
        {t.privacy.title}
      </h2>
      <p className="mt-5 max-w-2xl text-zinc-400 leading-relaxed">{t.privacy.subtitle}</p>

      <div className="mt-10 sm:mt-12 rounded-3xl border border-white/[0.08] bg-[#0D0D10] grid md:grid-cols-3 md:divide-x divide-y md:divide-y-0 divide-white/[0.08]">
        {t.privacy.modes.map((m) => (
          <div key={m.n} className="p-7 sm:p-8">
            <span className="font-mono text-xs tracking-widest text-zinc-500">{m.n}</span>
            <h3 className="mt-4 text-xl font-semibold tracking-tight">{m.title}</h3>
            <p className="mt-3 text-sm text-zinc-400 leading-relaxed">{m.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default EcosystemPrivacy;
