"use client";

// Planes y licenciamiento (acceso anticipado).

import { FiCheck } from "react-icons/fi";

type Props = { onSelectInterest: (interest: string) => void };

const PLANS = [
  {
    name: "Starter / Free",
    tag: "USO PERSONAL",
    features: ["Cámara virtual con smartphone", "Teleprompter básico", "Sin marca de agua invasiva"],
    cta: "Unirme al acceso anticipado",
    interest: "acceso-anticipado",
    primary: false,
  },
  {
    name: "Pro Individual",
    tag: "CREADORES · CONSULTORES",
    features: ["Efectos de estudio en tiempo real", "Seguimiento de voz (Voice-Follow)", "Base de conocimiento local (RAG)", "BYOK: tu LLM local o API"],
    cta: "Unirme al acceso anticipado",
    interest: "acceso-anticipado",
    primary: true,
  },
  {
    name: "Pro + Nerova Cloud",
    tag: "SIN GPU DEDICADA",
    features: ["Todo lo de Pro", "Nube de inferencia especializada", "Latencia ultra baja lista para usar"],
    cta: "Consultar BYOK / Cloud",
    interest: "byok-cloud",
    primary: false,
  },
  {
    name: "Teams / Enterprise",
    tag: "B2B · EQUIPOS",
    features: ["Licencias por asiento", "Battlecards compartidas de equipo", "Modo 100% local / Zero-Retention", "Control administrativo y soporte dedicado"],
    cta: "Solicitar Demo B2B",
    interest: "demo-b2b",
    primary: false,
    b2b: true,
  },
];

const Pricing = ({ onSelectInterest }: Props) => (
  <section id="planes" className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
    <p className="font-mono text-xs tracking-widest text-amber-400/90">07 / PLANES</p>
    <h2 className="mt-4 max-w-3xl text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.1]">
      Elige cómo quieres usar Nerova.
    </h2>
    <p className="mt-5 text-zinc-400">Programa de Acceso Anticipado y Pilotos B2B.</p>

    <div className="mt-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      {PLANS.map((p) => (
        <article
          key={p.name}
          className={`studio-card flex flex-col rounded-2xl p-6 ${p.primary ? "border-t-2 !border-t-amber-400/70" : ""} ${
            p.b2b ? "!border-white/[0.2]" : ""
          }`}
        >
          <span className="font-mono text-[10px] tracking-widest text-zinc-500">{p.tag}</span>
          <h3 className="mt-3 text-xl font-semibold tracking-tight">{p.name}</h3>
          <ul className="mt-5 space-y-3 text-sm text-zinc-300 flex-1">
            {p.features.map((f) => (
              <li key={f} className="flex items-start gap-2">
                <FiCheck className="mt-0.5 shrink-0 text-zinc-500" aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => onSelectInterest(p.interest)}
            className={`mt-7 rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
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

export default Pricing;
