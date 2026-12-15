// Privacidad por arquitectura.

const MODES = [
  {
    n: "01",
    title: "100% Local (On-Device)",
    text: "Audio efímero en memoria, RAG e inferencia locales. Zero-Retention: nada se guarda en terceros.",
  },
  {
    n: "02",
    title: "BYOK (Bring Your Own Key)",
    text: "Conecta tu propio proveedor o endpoint privado de LLM, sin ataduras a un solo proveedor.",
  },
  {
    n: "03",
    title: "Nerova Cloud",
    text: "Inferencia especializada de ultra-baja latencia para portátiles sin GPU dedicada.",
  },
];

const EcosystemPrivacy = () => (
  <section id="privacidad" className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
    <p className="font-mono text-xs tracking-widest text-amber-400/90">06 / PRIVACIDAD</p>
    <h2 className="mt-4 max-w-3xl text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.1]">
      Privacidad por arquitectura. Elige dónde corre tu IA.
    </h2>
    <p className="mt-5 max-w-2xl text-zinc-400">
      Nerova aparece como una cámara estándar: sin bots invitados y sin plugins invasivos en tus reuniones.
    </p>

    <div className="mt-12 rounded-3xl border border-white/[0.08] bg-[#0D0D10] grid md:grid-cols-3 md:divide-x divide-y md:divide-y-0 divide-white/[0.08]">
      {MODES.map((m) => (
        <div key={m.n} className="p-8">
          <span className="font-mono text-xs tracking-widest text-zinc-500">{m.n}</span>
          <h3 className="mt-4 text-xl font-semibold tracking-tight">{m.title}</h3>
          <p className="mt-3 text-sm text-zinc-400 leading-relaxed">{m.text}</p>
        </div>
      ))}
    </div>
  </section>
);

export default EcosystemPrivacy;
