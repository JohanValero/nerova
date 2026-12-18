"use client";

// Comparador interactivo Antes / Después.

import { useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/i18n/LanguageContext";

const StudioShowcase = () => {
  const [position, setPosition] = useState(50);
  const { t } = useLanguage();

  return (
    <section id="producto" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
      <p className="font-mono text-xs tracking-widest text-amber-400/90">{t.showcase.eyebrow}</p>
      <h2 className="mt-4 max-w-3xl text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.1]">
        {t.showcase.title}
      </h2>

      <div className="relative mt-10 sm:mt-12 max-w-5xl mx-auto aspect-video overflow-hidden rounded-2xl sm:rounded-3xl border border-white/[0.12] select-none">
        <Image
          src="/images/studio-after.jpg"
          alt={t.showcase.afterAlt}
          fill
          sizes="(min-width: 1024px) 1024px, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
          <Image
            src="/images/studio-before.jpg"
            alt={t.showcase.beforeAlt}
            fill
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="object-cover"
          />
        </div>

        <span className="sm:hidden absolute top-2.5 left-2.5 rounded-full bg-black/70 backdrop-blur px-2.5 py-1 text-[10px] text-white">
          {t.showcase.beforeBadgeShort}
        </span>
        <span className="hidden sm:inline-block absolute top-3 left-3 rounded-full bg-black/65 backdrop-blur px-3 py-1 text-[11px] text-white">
          {t.showcase.beforeBadgeFull}
        </span>

        <span className="sm:hidden absolute top-2.5 right-2.5 rounded-full bg-black/70 backdrop-blur px-2.5 py-1 text-[10px] text-amber-300">
          {t.showcase.afterBadgeShort}
        </span>
        <span className="hidden sm:inline-block absolute top-3 right-3 rounded-full bg-black/65 backdrop-blur px-3 py-1 text-[11px] text-white">
          {t.showcase.afterBadgeFull}
        </span>

        <div
          className="absolute top-0 bottom-0 w-px bg-white/80 pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-studioInk text-studioBlack shadow-lg text-sm font-bold">
            ‹›
          </span>
        </div>

        <input
          type="range"
          min={5}
          max={95}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label={t.showcase.sliderAria}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <p className="mt-3 text-center font-mono text-[11px] tracking-wider text-zinc-500">{t.showcase.dragHint}</p>

      <div className="mt-10 max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
        {t.showcase.points.map((p) => (
          <div key={p.title} className="border-t border-white/10 pt-5">
            <h3 className="font-medium text-studioInk">{p.title}</h3>
            <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{p.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StudioShowcase;
