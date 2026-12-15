"use client";

// Hero editorial con monitor cinematográfico y teleprompter pegado al lente.

import { useState } from "react";
import Image from "next/image";

type Props = { onSelectInterest: (interest: string) => void };

const SCENARIOS = [
  {
    id: "objecion",
    label: "Objeción B2B",
    lines: [
      "Entiendo la preocupación por el precio inicial.",
      "Lo que vemos es un ciclo de venta mucho más corto.",
      "¿Te muestro cómo encaja con tu flujo actual?",
    ],
  },
  {
    id: "ingles",
    label: "Demo en inglés",
    lines: [
      "Thanks for joining, let me walk you through the proposal.",
      "The rollout takes about three weeks with a dedicated team.",
      "Happy to answer any questions along the way.",
    ],
  },
  {
    id: "webinar",
    label: "Webinar",
    lines: [
      "Hoy veremos tres formas de mejorar tu presencia en cámara.",
      "La primera: mirar siempre al lente sin perder tus notas.",
      "Empecemos por lo más importante: la preparación.",
    ],
  },
];

const PLATFORMS = ["Zoom", "Google Meet", "Microsoft Teams", "OBS Studio", "Navegadores"];

const Hero = ({ onSelectInterest }: Props) => {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [lineIdx, setLineIdx] = useState(1);
  const scenario = SCENARIOS[scenarioIdx];

  const changeScenario = (i: number) => {
    setScenarioIdx(i);
    setLineIdx(1);
  };
  const advance = () => setLineIdx((l) => (l >= scenario.lines.length - 1 ? 0 : l + 1));

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 sm:pt-24 pb-16 text-center">
      <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.04] px-4 py-1.5 font-mono text-[11px] tracking-widest text-zinc-300">
        <span className="tally h-2 w-2 rounded-full bg-studioLive" aria-hidden="true" />
        STUDIO CAM · TELEPROMPTER EN LENTE · 0 BOTS
      </span>

      <h1 className="mt-8 text-4xl sm:text-6xl lg:text-[4.5rem] font-semibold tracking-[-0.035em] leading-[1.05]">
        Tu smartphone es tu estudio.
        <br />
        <span className="bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
          Tu voz guía el teleprompter.
        </span>
      </h1>

      <p className="mt-6 text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto">
        Nerova convierte el celular que ya tienes en una cámara tipo DSLR y en un teleprompter inteligente pegado al lente,
        con conocimiento en vivo y sin bots en tus llamadas.
      </p>

      <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => onSelectInterest("demo-b2b")}
          className="rounded-full bg-studioInk px-7 py-3 font-medium text-studioBlack hover:bg-white transition-colors"
        >
          Solicitar Demo B2B
        </button>
        <button
          type="button"
          onClick={() => onSelectInterest("acceso-anticipado")}
          className="rounded-full border border-white/[0.14] bg-white/[0.06] px-7 py-3 font-medium text-white hover:bg-white/[0.12] transition-colors"
        >
          Acceso Anticipado
        </button>
      </div>

      {/* Monitor cinematográfico */}
      <div className="mt-14 max-w-5xl mx-auto rounded-2xl sm:rounded-3xl border border-white/[0.12] bg-[#0B0B0D] p-2 shadow-[0_40px_120px_rgba(0,0,0,0.85)]">
        <div className="relative aspect-video overflow-hidden rounded-xl sm:rounded-2xl text-left">
          <Image
            src="/images/studio-after.jpg"
            alt="Profesional mirando directamente al lente durante una videollamada, con fondo desenfocado tipo DSLR"
            fill
            priority
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/70" />

          {/* Lente */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-black ring-2 ring-white/30" />
            <span className="h-1.5 w-1.5 rounded-full bg-green-400 shadow-[0_0_8px_#4ade80]" />
          </div>

          {/* Teleprompter */}
          <button
            type="button"
            onClick={advance}
            aria-label="Avanzar línea del teleprompter"
            className="absolute bottom-16 left-3 right-3 sm:bottom-auto sm:left-auto sm:right-5 sm:top-12 sm:w-[44%] rounded-2xl border border-white/15 bg-black/70 backdrop-blur-xl p-4 text-left"
          >
            <div className="mb-3 flex items-center gap-2 font-mono text-[10px] tracking-widest text-amber-300">
              <span className="flex items-center gap-0.5" aria-hidden="true">
                {[0, 0.2, 0.4, 0.1].map((d, i) => (
                  <span key={i} className="voice-bar" style={{ animationDelay: `${d}s` }} />
                ))}
              </span>
              VOICE-FOLLOW
            </div>
            <div className="space-y-2 text-xs sm:text-sm leading-snug">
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

          {/* Dock inferior */}
          <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/60 backdrop-blur-xl px-3 py-2">
            <div role="tablist" aria-label="Escenarios de ejemplo" className="flex gap-1">
              {SCENARIOS.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={i === scenarioIdx}
                  onClick={() => changeScenario(i)}
                  className={`rounded-full px-3 py-1 text-xs transition-colors ${
                    i === scenarioIdx ? "bg-studioInk text-studioBlack" : "text-zinc-300 hover:bg-white/10"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <div className="hidden sm:flex gap-4 font-mono text-[10px] tracking-widest text-zinc-400">
              <span>f/1.8 BOKEH</span>
              <span>0 BOTS</span>
              <span>RAG ACTIVO</span>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-10 text-sm text-zinc-500">Compatible como cámara estándar en</p>
      <ul className="mt-3 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-zinc-300 font-medium">
        {PLATFORMS.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </section>
  );
};

export default Hero;
