"use client";

// Planes y licenciamiento (acceso anticipado).

import { FiCheck } from "react-icons/fi";
import { useLanguage } from "@/i18n/LanguageContext";

type Props = { onSelectInterest: (interest: string) => void };

const Pricing = ({ onSelectInterest }: Props) => {
  const { t } = useLanguage();

  return (
    <section id="planes" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
      <p className="font-mono text-xs tracking-widest text-amber-400/90">{t.pricing.eyebrow}</p>
      <h2 className="mt-4 max-w-3xl text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.1]">
        {t.pricing.title}
      </h2>
      <p className="mt-5 text-zinc-400">{t.pricing.subtitle}</p>

      <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {t.pricing.plans.map((p) => (
          <article
            key={p.name}
            className={`studio-card flex flex-col rounded-2xl p-6 hover:border-white/[0.18] ${
              p.primary ? "border-t-2 !border-t-amber-400/80" : ""
            } ${p.b2b ? "!border-white/[0.2]" : ""}`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] tracking-widest text-zinc-500">{p.tag}</span>
              {p.primary && (
                <span className="rounded-full bg-amber-400/15 border border-amber-400/30 px-2 py-0.5 font-mono text-[9px] tracking-wider text-amber-300">
                  {t.pricing.popularBadge}
                </span>
              )}
            </div>
            <h3 className="mt-3 text-xl font-semibold tracking-tight">{p.name}</h3>
            <ul className="mt-5 space-y-3 text-sm text-zinc-300 flex-1">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5">
                  <FiCheck className="mt-0.5 shrink-0 text-amber-400/80" aria-hidden="true" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => onSelectInterest(p.interest)}
              className={`mt-7 min-h-[44px] rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                p.primary || p.b2b
                  ? "bg-studioInk text-studioBlack hover:bg-white"
                  : "border border-white/[0.14] bg-white/[0.06] text-white hover:bg-white/[0.12]"
              }`}
            >
              {p.cta}
            </button>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Pricing;
