"use client";

// Preguntas frecuentes: layout editorial 4/8 con acordeón.

import { useState } from "react";
import Link from "next/link";
import { FiPlus } from "react-icons/fi";

const FAQS = [
  {
    q: "¿La otra persona nota que estoy usando un teleprompter?",
    a: "El texto se ubica junto al lente de la cámara, por lo que tu mirada se mantiene natural hacia el interlocutor. Además, el texto avanza con tu voz, sin movimientos bruscos ni controles manuales.",
  },
  {
    q: "¿Nerova mete algún bot a mis llamadas de Zoom, Meet o Teams?",
    a: "No. Nerova funciona como una cámara virtual y escucha el contexto localmente. No se invita ningún bot ni participante adicional a tu reunión.",
  },
  {
    q: "¿Qué pasa con la privacidad de mis reuniones y documentos?",
    a: "Puedes ejecutar todo de forma local, procesando el audio en memoria sin guardarlo (Zero-Retention). Tus documentos y battlecards permanecen bajo tu control.",
  },
  {
    q: "¿Necesito una GPU potente o puedo usar la nube de inferencia o BYOK?",
    a: "Si cuentas con una GPU dedicada puedes ejecutar todo en local. Si no, puedes conectar tu propio proveedor con BYOK o usar la nube de inferencia especializada de Nerova.",
  },
  {
    q: "¿Sirve para equipos de ventas con guiones y battlecards compartidos?",
    a: "Sí. El plan Teams / Enterprise está pensado para licencias por asiento y bases de conocimiento compartidas por equipo, con control administrativo.",
  },
  {
    q: "¿En qué fase se encuentra el producto y cómo solicito acceso?",
    a: "Nerova está en fase de acceso anticipado y pilotos B2B. Puedes solicitar una demo o unirte al acceso anticipado desde el formulario de contacto.",
  },
];

const FAQ = () => {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="max-w-6xl mx-auto px-4 sm:px-6 py-20 grid lg:grid-cols-12 gap-10">
      <div className="lg:col-span-4">
        <p className="font-mono text-xs tracking-widest text-amber-400/90">08 / FAQ</p>
        <h2 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.1]">Preguntas frecuentes</h2>
        <p className="mt-4 text-zinc-400 text-sm">¿Tienes otra duda?</p>
        <Link href="#contact" className="mt-2 inline-block text-sm text-white underline underline-offset-4 hover:text-zinc-300">
          Escríbenos desde el formulario
        </Link>
      </div>

      <div className="lg:col-span-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
        {FAQS.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q}>
              <h3>
                <button
                  type="button"
                  id={`faq-btn-${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left font-medium"
                >
                  {f.q}
                  <FiPlus aria-hidden="true" className={`shrink-0 text-zinc-400 transition-transform ${isOpen ? "rotate-45" : ""}`} />
                </button>
              </h3>
              {isOpen && (
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-btn-${i}`}
                  className="pb-5 pr-8 text-sm text-zinc-400 leading-relaxed"
                >
                  {f.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default FAQ;
