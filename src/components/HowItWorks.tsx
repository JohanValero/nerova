// Cómo funciona: 3 pasos con numeración mono.

const STEPS = [
  {
    n: "01",
    title: "Conecta tu smartphone",
    text: "Tu celular se convierte en una webcam profesional con desenfoque tipo DSLR, luz equilibrada y encuadre listo para Meet, Zoom, Teams u OBS.",
  },
  {
    n: "02",
    title: "Carga tu conocimiento y elige tu motor",
    text: "Importa battlecards, guiones, precios o documentación privada (RAG) y decide si corre 100% local, con tu propia llave (BYOK) o en Nerova Cloud.",
  },
  {
    n: "03",
    title: "Habla mirando siempre al lente",
    text: "La IA entiende la conversación sin meter bots a la llamada y el teleprompter avanza al ritmo de tu voz.",
  },
];

const HowItWorks = () => (
  <section id="como-funciona" className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
    <p className="font-mono text-xs tracking-widest text-amber-400/90">04 / CÓMO FUNCIONA</p>
    <h2 className="mt-4 max-w-3xl text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.1]">
      Tres pasos para hablar con presencia de estudio.
    </h2>

    <ol className="mt-14 grid md:grid-cols-3 gap-10">
      {STEPS.map((s) => (
        <li key={s.n} className="border-t border-white/10 pt-6">
          <span className="font-mono text-4xl text-amber-400/90">{s.n}</span>
          <h3 className="mt-5 text-xl font-semibold tracking-tight">{s.title}</h3>
          <p className="mt-3 text-zinc-400 leading-relaxed text-sm">{s.text}</p>
        </li>
      ))}
    </ol>
  </section>
);

export default HowItWorks;
