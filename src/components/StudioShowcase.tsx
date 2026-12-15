"use client";

// Comparador interactivo Antes / Después.

import { useState } from "react";
import Image from "next/image";

const POINTS = [
  { title: "Desenfoque DSLR sin halos", text: "Separación natural del fondo en tiempo real, sin bordes artificiales." },
  { title: "Luz, color y nitidez en vivo", text: "Retoques sutiles de iluminación, tono y detalle mientras hablas." },
  { title: "Encuadre y presets al instante", text: "Zoom, rotación y looks listos para cambiar con un clic." },
];

const StudioShowcase = () => {
  const [position, setPosition] = useState(50);

  return (
    <section id="producto" className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
      <p className="font-mono text-xs tracking-widest text-amber-400/90">01 / CALIDAD DE ESTUDIO</p>
      <h2 className="mt-4 max-w-3xl text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.1]">
        De webcam apagada a presencia DSLR. Con el celular que ya tienes.
      </h2>

      <div className="relative mt-12 max-w-5xl mx-auto aspect-video overflow-hidden rounded-2xl sm:rounded-3xl border border-white/[0.12] select-none">
        <Image
          src="/images/studio-after.jpg"
          alt="Con Nerova: bokeh DSLR y contacto visual directo"
          fill
          sizes="(min-width: 1024px) 1024px, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
          <Image
            src="/images/studio-before.jpg"
            alt="Webcam tradicional: fondo plano y mirada desviada"
            fill
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="object-cover"
          />
        </div>

        <span className="absolute top-3 left-3 rounded-full bg-black/60 backdrop-blur px-3 py-1 text-[11px] text-white">
          Webcam tradicional · Mirada desviada
        </span>
        <span className="absolute top-3 right-3 rounded-full bg-black/60 backdrop-blur px-3 py-1 text-[11px] text-white">
          Nerova Studio · Bokeh DSLR + Contacto visual
        </span>

        <div
          className="absolute top-0 bottom-0 w-px bg-white/80 pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-studioInk text-studioBlack shadow-lg text-sm font-bold">
            ‹›
          </span>
        </div>

        <input
          type="range"
          min={5}
          max={95}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label="Comparar webcam tradicional con Nerova Studio"
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>

      <div className="mt-10 max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
        {POINTS.map((p) => (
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
