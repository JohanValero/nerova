"use client";

// Casos de uso con segmented control.

import { useState } from "react";

const CASES = [
  {
    id: "ventas",
    tab: "Ventas & Preventa",
    audience: "B2B · PRIORITARIO",
    challenge: "Objeciones de precio, seguridad o competencia en plena llamada, sin poder apartar la mirada del prospecto.",
    help: "Battlecards y guías de descubrimiento (MEDDIC/BANT) aparecen como frases cortas junto al lente.",
    result: "Respuestas consistentes y contacto visual constante durante toda la demo.",
    source: "Battlecard · Precio vs. competencia",
    lang: "ES",
    line: "«Hablemos del costo total frente al tiempo que ahorras en cada ciclo de venta.»",
  },
  {
    id: "consultoria",
    tab: "Consultoría Bilingüe",
    audience: "B2B",
    challenge: "Presentar propuestas y demos a clientes internacionales con seguridad en un segundo idioma.",
    help: "Frases naturales ES ↔ EN en tiempo real para demos, propuestas y reuniones ejecutivas.",
    result: "Comunicación fluida y profesional sin depender de notas en otra pantalla.",
    source: "Propuesta comercial · Fases del piloto",
    lang: "EN",
    line: "«We can start with a two-week pilot and review the results together.»",
  },
  {
    id: "regulado",
    tab: "Soporte & Regulado",
    audience: "B2B",
    challenge: "Llamadas confidenciales en finanzas, seguros, legal o salud donde los bots y las grabaciones no son opción.",
    help: "Sin bots, modo 100% local y sin retención de audio. Voice-Follow ayuda a no omitir disclaimers obligatorios.",
    result: "Cumplimiento más sencillo y contexto de cuenta, SLAs y renovaciones al alcance.",
    source: "Guía de cumplimiento · Disclaimers",
    lang: "ES",
    line: "«Esta conversación no constituye asesoría financiera personalizada.»",
  },
  {
    id: "creadores",
    tab: "Creadores & Webinars",
    audience: "B2C · PROSUMER",
    challenge: "Grabar con calidad de estudio siguiendo un guion, sin comprar cámara, lente y teleprompter físico.",
    help: "Cámara DSLR virtual y guion guiado por voz en una sola herramienta.",
    result: "Presencia de estudio con el celular que ya tienes, mirando siempre al lente.",
    source: "Guion · Bloque 2 de 5",
    lang: "ES",
    line: "«Ahora pasemos a la segunda clave: la preparación del guion.»",
  },
];

const UseCases = () => {
  const [active, setActive] = useState(0);
  const c = CASES[active];

  return (
    <section id="casos-de-uso" className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
      <p className="font-mono text-xs tracking-widest text-amber-400/90">05 / CASOS DE USO</p>
      <h2 className="mt-4 max-w-3xl text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.1]">
        Hecho para quienes viven de comunicar.
      </h2>

      <div
        role="tablist"
        aria-label="Casos de uso"
        className="mt-10 inline-flex flex-wrap gap-1 rounded-3xl sm:rounded-full border border-white/[0.08] bg-studioSurface p-1"
      >
        {CASES.map((x, i) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            id={`tab-${x.id}`}
            aria-selected={i === active}
            aria-controls={`panel-${x.id}`}
            onClick={() => setActive(i)}
            className={`rounded-full px-4 py-2 text-sm transition-colors ${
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
        className="mt-10 grid lg:grid-cols-12 gap-10"
      >
        <div className="lg:col-span-5 space-y-6">
          <span className="font-mono text-[11px] tracking-widest text-zinc-500">{c.audience}</span>
          {[
            ["El reto", c.challenge],
            ["Cómo ayuda Nerova", c.help],
            ["Resultado", c.result],
          ].map(([h, t]) => (
            <div key={h} className="border-t border-white/10 pt-4">
              <h3 className="font-medium text-studioInk">{h}</h3>
              <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{t}</p>
            </div>
          ))}
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-white/[0.12] bg-[#0D0D10] p-6 sm:p-8 flex flex-col justify-center">
          <div className="flex items-center justify-between font-mono text-[10px] tracking-widest text-zinc-500">
            <span>FUENTE · {c.source.toUpperCase()}</span>
            <span>IDIOMA · {c.lang}</span>
          </div>
          <p className="mt-6 border-l-2 border-amber-400 pl-4 text-xl sm:text-2xl text-white leading-snug">{c.line}</p>
        </div>
      </div>
    </section>
  );
};

export default UseCases;
