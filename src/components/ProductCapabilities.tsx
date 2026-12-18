"use client";

// Teleprompter, inteligencia contextual y comparativa.

import Image from "next/image";
import { useLanguage } from "@/i18n/LanguageContext";

const ProductCapabilities = () => {
  const { t } = useLanguage();

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 space-y-20 sm:space-y-28">
      {/* Teleprompter */}
      <div className="grid lg:grid-cols-12 gap-8 sm:gap-10 items-center">
        <div className="lg:col-span-7 relative aspect-video overflow-hidden rounded-2xl sm:rounded-3xl border border-white/[0.12]">
          <Image
            src="/images/hardware-setup.jpg"
            alt={t.capabilities.teleprompter.imgAlt}
            fill
            sizes="(min-width: 1024px) 700px, 100vw"
            className="object-cover"
          />
          <span className="absolute top-3 sm:top-4 left-1/2 -translate-x-1/2 max-w-[92%] text-center rounded-full bg-black/70 backdrop-blur px-3 py-1 font-mono text-[9px] sm:text-[10px] tracking-widest text-amber-300">
            {t.capabilities.teleprompter.badge}
          </span>
        </div>
        <div className="lg:col-span-5">
          <p className="font-mono text-xs tracking-widest text-amber-400/90">{t.capabilities.teleprompter.eyebrow}</p>
          <h2 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.1]">
            {t.capabilities.teleprompter.title}
          </h2>
          <p className="mt-5 text-zinc-400 leading-relaxed">{t.capabilities.teleprompter.text}</p>
        </div>
      </div>

      {/* RAG */}
      <div className="grid lg:grid-cols-12 gap-8 sm:gap-10 items-center">
        <div className="lg:col-span-5 order-2 lg:order-1">
          <p className="font-mono text-xs tracking-widest text-amber-400/90">{t.capabilities.rag.eyebrow}</p>
          <h2 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.1]">
            {t.capabilities.rag.title}
          </h2>
          <p className="mt-5 text-zinc-400 leading-relaxed">{t.capabilities.rag.text}</p>
        </div>

        <div className="lg:col-span-7 order-1 lg:order-2 overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0D0D10]">
          <div className="flex items-center gap-2 border-b border-white/[0.08] px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            <span className="ml-3 font-mono text-[10px] sm:text-[11px] tracking-widest text-zinc-500">
              {t.capabilities.rag.windowTitle}
            </span>
          </div>
          <div className="p-5 sm:p-6 space-y-5 text-sm">
            <div>
              <p className="font-mono text-[10px] tracking-widest text-zinc-500">{t.capabilities.rag.speakerLabel}</p>
              <p className="mt-2 text-zinc-200">{t.capabilities.rag.speakerQuote}</p>
            </div>
            <div className="border-t border-white/[0.08] pt-5">
              <p className="font-mono text-[10px] tracking-widest text-amber-300">{t.capabilities.rag.detectedLabel}</p>
              <p className="mt-2 text-zinc-400">{t.capabilities.rag.detectedMeta}</p>
            </div>
            <div className="rounded-xl border border-amber-400/20 bg-white/[0.04] p-4">
              <p className="font-mono text-[10px] tracking-widest text-zinc-400">{t.capabilities.rag.suggestionLabel}</p>
              <p className="mt-2 text-white leading-snug">{t.capabilities.rag.suggestionQuote}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Comparativa */}
      <div>
        <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.1] max-w-2xl">
          {t.capabilities.comparison.title}
        </h2>
        <div className="mt-8 sm:mt-10 overflow-hidden rounded-2xl border border-white/[0.08]">
          <div className="hidden sm:grid grid-cols-3 gap-6 px-6 py-3 font-mono text-[11px] tracking-widest text-zinc-500 border-b border-white/[0.08]">
            <span />
            <span>{t.capabilities.comparison.othersCol}</span>
            <span className="text-amber-300">{t.capabilities.comparison.nerovaCol}</span>
          </div>
          <div className="divide-y divide-white/[0.08]">
            {t.capabilities.comparison.rows.map((r) => (
              <div key={r.label} className="grid sm:grid-cols-3 gap-3 sm:gap-6 px-5 sm:px-6 py-5 text-sm">
                <span className="font-medium text-studioInk">{r.label}</span>
                <div className="sm:contents space-y-2 sm:space-y-0">
                  <div>
                    <span className="sm:hidden block font-mono text-[10px] tracking-wider text-zinc-600 mb-0.5">
                      {t.capabilities.comparison.othersCol}
                    </span>
                    <span className="text-zinc-500">{r.other}</span>
                  </div>
                  <div>
                    <span className="sm:hidden block font-mono text-[10px] tracking-wider text-amber-400/90 mb-0.5">
                      {t.capabilities.comparison.nerovaCol}
                    </span>
                    <span className="text-zinc-100">{r.nerova}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductCapabilities;
