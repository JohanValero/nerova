"use client";

// Hero editorial con monitor cinematográfico y teleprompter pegado al lente.

import { useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/i18n/LanguageContext";

type Props = { onSelectInterest: (interest: string) => void };

const Hero = ({ onSelectInterest }: Props) => {
  const { t } = useLanguage();
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [lineIdx, setLineIdx] = useState(1);
  const scenario = t.hero.scenarios[scenarioIdx] ?? t.hero.scenarios[0];

  const changeScenario = (i: number) => {
    setScenarioIdx(i);
    setLineIdx(1);
  };
  const advance = () => setLineIdx((l) => (l >= scenario.lines.length - 1 ? 0 : l + 1));

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 sm:pt-24 pb-16 text-center">
      <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.04] px-3.5 sm:px-4 py-1.5 font-mono text-[10px] sm:text-[11px] tracking-widest text-zinc-300">
        <span className="tally h-2 w-2 rounded-full bg-studioLive shrink-0" aria-hidden="true" />
        <span>{t.hero.badge}</span>
      </span>

      <h1 className="mt-7 sm:mt-8 text-[2.25rem] sm:text-6xl lg:text-[4.5rem] font-semibold tracking-[-0.035em] leading-[1.06]">
        {t.hero.h1Top}
        <br />
        <span className="bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
          {t.hero.h1Gradient}
        </span>
      </h1>

      <p className="mt-5 sm:mt-6 text-base sm:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
        {t.hero.subtitle}
      </p>

      <div className="mt-8 sm:mt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 max-w-md sm:max-w-none mx-auto">
        <button
          type="button"
          onClick={() => onSelectInterest("demo-b2b")}
          className="min-h-[48px] w-full sm:w-auto rounded-full bg-studioInk px-7 py-3 font-medium text-studioBlack hover:bg-white transition-colors"
        >
          {t.hero.ctaPrimary}
        </button>
        <button
          type="button"
          onClick={() => onSelectInterest("acceso-anticipado")}
          className="min-h-[48px] w-full sm:w-auto rounded-full border border-white/[0.14] bg-white/[0.06] px-7 py-3 font-medium text-white hover:bg-white/[0.12] transition-colors"
        >
          {t.hero.ctaSecondary}
        </button>
      </div>

      {/* Monitor cinematográfico */}
      <div className="mt-12 sm:mt-14 max-w-5xl mx-auto rounded-2xl sm:rounded-3xl border border-white/[0.12] bg-[#0B0B0D] p-2 shadow-[0_40px_120px_rgba(0,0,0,0.85)]">
        <div className="relative aspect-video overflow-hidden rounded-xl sm:rounded-2xl text-left">
          <Image
            src="/images/studio-after.jpg"
            alt={t.hero.imgAlt}
            fill
            priority
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/65" />

          {/* Lente */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-black ring-2 ring-white/30" />
            <span className="h-1.5 w-1.5 rounded-full bg-green-400 shadow-[0_0_8px_#4ade80]" />
          </div>

          {/* Teleprompter flotante en tablet/desktop */}
          <button
            type="button"
            onClick={advance}
            aria-label={t.hero.prompterAria}
            className="hidden sm:block absolute right-5 top-12 w-[46%] lg:w-[44%] rounded-2xl border border-white/15 bg-black/75 backdrop-blur-xl p-4 text-left hover:border-amber-400/40 transition-colors"
          >
            <div className="mb-3 flex items-center justify-between gap-2 font-mono text-[10px] tracking-widest text-amber-300">
              <span className="flex items-center gap-2">
                <span className="flex items-center gap-0.5" aria-hidden="true">
                  {[0, 0.2, 0.4, 0.1].map((d, i) => (
                    <span key={i} className="voice-bar" style={{ animationDelay: `${d}s` }} />
                  ))}
                </span>
                {t.hero.voiceFollow}
              </span>
              <span className="text-zinc-400">{t.hero.prompterTapHint}</span>
            </div>
            <div className="space-y-2 text-sm leading-snug">
              {scenario.lines.map((l, i) => (
                <p
                  key={l}
                  className={
                    i === lineIdx
                      ? "border-l-2 border-amber-400 pl-3 font-medium text-white"
                      : i < lineIdx
                        ? "pl-3 text-zinc-500"
                        : "pl-3 text-zinc-400"
                  }
                >
                  {l}
                </p>
              ))}
            </div>
          </button>

          {/* Dock inferior en tablet/desktop */}
          <div className="hidden sm:flex absolute bottom-3 left-3 right-3 flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/65 backdrop-blur-xl px-3 py-2">
            <div role="tablist" aria-label={t.hero.scenariosAria} className="flex gap-1">
              {t.hero.scenarios.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={i === scenarioIdx}
                  onClick={() => changeScenario(i)}
                  className={`rounded-full px-3 py-1 text-xs transition-colors ${
                    i === scenarioIdx ? "bg-studioInk text-studioBlack font-medium" : "text-zinc-300 hover:bg-white/10"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <div className="flex gap-4 font-mono text-[10px] tracking-widest text-zinc-400">
              <span>f/1.8 BOKEH</span>
              <span>0 BOTS</span>
              <span>{t.hero.ragActive}</span>
            </div>
          </div>
        </div>

        {/* Deck interactivo en móvil (< sm) sin tapar la cámara */}
        <div className="sm:hidden mt-2 space-y-2 text-left">
          <button
            type="button"
            onClick={advance}
            aria-label={t.hero.prompterAria}
            className="w-full rounded-xl border border-white/12 bg-studioSurface p-4 text-left active:bg-studioElevated transition-colors"
          >
            <div className="mb-2.5 flex items-center justify-between gap-2 font-mono text-[10px] tracking-widest text-amber-300">
              <span className="flex items-center gap-2">
                <span className="flex items-center gap-0.5" aria-hidden="true">
                  {[0, 0.2, 0.4, 0.1].map((d, i) => (
                    <span key={i} className="voice-bar" style={{ animationDelay: `${d}s` }} />
                  ))}
                </span>
                {t.hero.voiceFollow}
              </span>
              <span className="text-zinc-400">{t.hero.prompterTapHint}</span>
            </div>
            <div className="space-y-2 text-sm leading-snug">
              {scenario.lines.map((l, i) => (
                <p
                  key={l}
                  className={
                    i === lineIdx
                      ? "border-l-2 border-amber-400 pl-3 font-medium text-white"
                      : i < lineIdx
                        ? "pl-3 text-zinc-500"
                        : "pl-3 text-zinc-400"
                  }
                >
                  {l}
                </p>
              ))}
            </div>
          </button>

          <div
            role="tablist"
            aria-label={t.hero.scenariosAria}
            className="flex gap-1.5 overflow-x-auto no-scrollbar rounded-xl border border-white/10 bg-black/50 p-1.5"
          >
            {t.hero.scenarios.map((s, i) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={i === scenarioIdx}
                onClick={() => changeScenario(i)}
                className={`min-h-[36px] shrink-0 rounded-full px-3.5 py-1.5 text-xs transition-colors ${
                  i === scenarioIdx ? "bg-studioInk text-studioBlack font-medium" : "text-zinc-300 hover:bg-white/10"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-10 text-sm text-zinc-500">{t.hero.compatibleLabel}</p>
      <ul className="mt-3 flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-8 gap-y-2 text-sm sm:text-base text-zinc-300 font-medium">
        {t.hero.platforms.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </section>
  );
};

export default Hero;
