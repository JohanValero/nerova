// Teleprompter, inteligencia contextual y comparativa.

import Image from "next/image";

const ROWS = [
  { label: "Contacto visual", other: "Desvías la mirada a otra pantalla", nerova: "Texto junto al lente, mirada al frente" },
  { label: "Bots en la llamada", other: "Un bot entra a la reunión", nerova: "Ninguno: funciona como cámara estándar" },
  { label: "Timing de la ayuda", other: "Resúmenes después de la reunión", nerova: "Sugerencias en el segundo exacto" },
  { label: "Privacidad del audio", other: "Grabación y retención en la nube", nerova: "Local-first y Zero-Retention" },
];

const ProductCapabilities = () => (
  <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20 space-y-28">
    {/* Teleprompter */}
    <div className="grid lg:grid-cols-12 gap-10 items-center">
      <div className="lg:col-span-7 relative aspect-video overflow-hidden rounded-2xl sm:rounded-3xl border border-white/[0.12]">
        <Image
          src="/images/hardware-setup.jpg"
          alt="Smartphone montado sobre un monitor como cámara y teleprompter"
          fill
          sizes="(min-width: 1024px) 700px, 100vw"
          className="object-cover"
        />
        <span className="absolute top-4 left-1/2 -translate-x-1/2 rounded-full bg-black/60 backdrop-blur px-3 py-1 font-mono text-[10px] tracking-widest text-amber-300">
          SINCRONIZADO CON TU VOZ · CONTACTO VISUAL 100%
        </span>
      </div>
      <div className="lg:col-span-5">
        <p className="font-mono text-xs tracking-widest text-amber-400/90">02 / TELEPROMPTER</p>
        <h2 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.1]">
          El texto vive junto al lente. Avanza contigo.
        </h2>
        <p className="mt-5 text-zinc-400 leading-relaxed">
          El guion se muestra pegado a la cámara frontal, en vertical u horizontal. Voice-Follow detecta lo que dices
          línea por línea y avanza a tu ritmo, sin controles manuales ni saltos bruscos.
        </p>
      </div>
    </div>

    {/* RAG */}
    <div className="grid lg:grid-cols-12 gap-10 items-center">
      <div className="lg:col-span-5 order-2 lg:order-1">
        <p className="font-mono text-xs tracking-widest text-amber-400/90">03 / CONTEXTO EN VIVO</p>
        <h2 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.1]">
          Tu conocimiento, listo cuando surge la pregunta.
        </h2>
        <p className="mt-5 text-zinc-400 leading-relaxed">
          Escucha el contexto de forma local, sin bots, y busca en milisegundos en tus battlecards y documentos
          privados. Te devuelve frases cortas y hablables en español, inglés o bilingüe.
        </p>
      </div>

      <div className="lg:col-span-7 order-1 lg:order-2 overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0D0D10]">
        <div className="flex items-center gap-2 border-b border-white/[0.08] px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="ml-3 font-mono text-[11px] tracking-widest text-zinc-500">NEROVA · CONTEXTO EN VIVO</span>
        </div>
        <div className="p-5 sm:p-6 space-y-5 text-sm">
          <div>
            <p className="font-mono text-[10px] tracking-widest text-zinc-500">INTERLOCUTOR · AUDIO LOCAL · SIN BOT</p>
            <p className="mt-2 text-zinc-200">«¿Cómo manejan la seguridad de los datos y el cumplimiento normativo?»</p>
          </div>
          <div className="border-t border-white/[0.08] pt-5">
            <p className="font-mono text-[10px] tracking-widest text-amber-300">RAG PRIVADO · BATTLECARD DETECTADA</p>
            <p className="mt-2 text-zinc-400">Seguridad y cumplimiento · versión del equipo de preventa</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
            <p className="font-mono text-[10px] tracking-widest text-zinc-500">SUGERENCIA PARA DECIR</p>
            <p className="mt-2 text-white leading-snug">
              «Tus datos se procesan de forma local y no se almacenan. Si lo necesitas, te comparto el detalle técnico
              después de la llamada.»
            </p>
          </div>
        </div>
      </div>
    </div>

    {/* Comparativa */}
    <div>
      <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.1] max-w-2xl">
        Copilotos en pantalla frente a Nerova.
      </h2>
      <div className="mt-10 overflow-hidden rounded-2xl border border-white/[0.08]">
        <div className="hidden sm:grid grid-cols-3 gap-6 px-6 py-3 font-mono text-[11px] tracking-widest text-zinc-500 border-b border-white/[0.08]">
          <span />
          <span>COPILOTOS EN PANTALLA</span>
          <span className="text-studioInk">NEROVA</span>
        </div>
        <div className="divide-y divide-white/[0.08]">
          {ROWS.map((r) => (
            <div key={r.label} className="grid sm:grid-cols-3 gap-2 sm:gap-6 px-6 py-5 text-sm">
              <span className="font-medium text-studioInk">{r.label}</span>
              <span className="text-zinc-500">{r.other}</span>
              <span className="text-zinc-200">{r.nerova}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default ProductCapabilities;
