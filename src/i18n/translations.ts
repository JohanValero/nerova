export type Locale = "es" | "en" | "pt";

export const LOCALES: { code: Locale; label: string; name: string }[] = [
  { code: "es", label: "ES", name: "Español" },
  { code: "en", label: "EN", name: "English" },
  { code: "pt", label: "PT", name: "Português" },
];

export type TranslationDict = {
  meta: {
    title: string;
    description: string;
  };
  header: {
    nav: { href: string; label: string }[];
    cta: string;
    homeAria: string;
    openMenuAria: string;
    closeMenuAria: string;
    langLabel: string;
  };
  hero: {
    badge: string;
    h1Top: string;
    h1Gradient: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    imgAlt: string;
    prompterAria: string;
    prompterTapHint: string;
    voiceFollow: string;
    ragActive: string;
    scenariosAria: string;
    scenarios: { id: string; label: string; lines: string[] }[];
    compatibleLabel: string;
    platforms: string[];
  };
  showcase: {
    eyebrow: string;
    title: string;
    afterAlt: string;
    beforeAlt: string;
    beforeBadgeShort: string;
    beforeBadgeFull: string;
    afterBadgeShort: string;
    afterBadgeFull: string;
    sliderAria: string;
    dragHint: string;
    points: { title: string; text: string }[];
  };
  capabilities: {
    teleprompter: {
      eyebrow: string;
      imgAlt: string;
      badge: string;
      title: string;
      text: string;
    };
    rag: {
      eyebrow: string;
      title: string;
      text: string;
      windowTitle: string;
      speakerLabel: string;
      speakerQuote: string;
      detectedLabel: string;
      detectedMeta: string;
      suggestionLabel: string;
      suggestionQuote: string;
    };
    comparison: {
      title: string;
      othersCol: string;
      nerovaCol: string;
      rows: { label: string; other: string; nerova: string }[];
    };
  };
  howItWorks: {
    eyebrow: string;
    title: string;
    steps: { n: string; title: string; text: string }[];
  };
  useCases: {
    eyebrow: string;
    title: string;
    tablistAria: string;
    challengeHeading: string;
    helpHeading: string;
    resultHeading: string;
    sourcePrefix: string;
    langPrefix: string;
    cases: {
      id: string;
      tab: string;
      audience: string;
      challenge: string;
      help: string;
      result: string;
      source: string;
      lang: string;
      line: string;
    }[];
  };
  privacy: {
    eyebrow: string;
    title: string;
    subtitle: string;
    modes: { n: string; title: string; text: string }[];
  };
  pricing: {
    eyebrow: string;
    title: string;
    subtitle: string;
    popularBadge: string;
    plans: {
      name: string;
      tag: string;
      features: string[];
      cta: string;
      interest: string;
      primary: boolean;
      b2b?: boolean;
    }[];
  };
  faq: {
    eyebrow: string;
    title: string;
    moreLabel: string;
    moreCta: string;
    items: { q: string; a: string }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    bullets: string[];
    fields: {
      name: string;
      email: string;
      company: string;
      phone: string;
      interest: string;
      interestPlaceholder: string;
      message: string;
    };
    interests: { value: string; label: string }[];
    submitIdle: string;
    submitLoading: string;
    statusOk: string;
    statusError: string;
    statusNetwork: string;
  };
  footer: {
    tagline: string;
    navHeading: string;
    accessHeading: string;
    accessLinks: string[];
    rights: string;
    backToTop: string;
  };
};

export const TRANSLATIONS: Record<Locale, TranslationDict> = {
  es: {
    meta: {
      title: "Nerova — Cámara de Estudio y Teleprompter IA sin Bots",
      description:
        "Convierte tu smartphone en una cámara profesional tipo DSLR y en un teleprompter IA pegado al lente que sigue tu voz en tiempo real. Privacidad local-first, BYOK y cero bots en tus llamadas.",
    },
    header: {
      nav: [
        { href: "#producto", label: "Estudio" },
        { href: "#como-funciona", label: "Cómo funciona" },
        { href: "#casos-de-uso", label: "Casos de uso" },
        { href: "#privacidad", label: "Privacidad" },
        { href: "#planes", label: "Planes" },
        { href: "#faq", label: "FAQ" },
      ],
      cta: "Solicitar Demo",
      homeAria: "Nerova — inicio",
      openMenuAria: "Abrir menú",
      closeMenuAria: "Cerrar menú",
      langLabel: "Idioma",
    },
    hero: {
      badge: "STUDIO CAM · TELEPROMPTER EN LENTE · 0 BOTS",
      h1Top: "Tu smartphone es tu estudio.",
      h1Gradient: "Tu voz guía el teleprompter.",
      subtitle:
        "Nerova convierte el celular que ya tienes en una cámara tipo DSLR y en un teleprompter inteligente pegado al lente, con conocimiento en vivo y sin bots en tus llamadas.",
      ctaPrimary: "Solicitar Demo B2B",
      ctaSecondary: "Acceso Anticipado",
      imgAlt: "Profesional mirando directamente al lente durante una videollamada, con fondo desenfocado tipo DSLR",
      prompterAria: "Avanzar línea del teleprompter",
      prompterTapHint: "Toca para avanzar",
      voiceFollow: "VOICE-FOLLOW",
      ragActive: "RAG ACTIVO",
      scenariosAria: "Escenarios de ejemplo",
      scenarios: [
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
      ],
      compatibleLabel: "Compatible como cámara estándar en",
      platforms: ["Zoom", "Google Meet", "Microsoft Teams", "OBS Studio", "Navegadores"],
    },
    showcase: {
      eyebrow: "01 / CALIDAD DE ESTUDIO",
      title: "De webcam apagada a presencia DSLR. Con el celular que ya tienes.",
      afterAlt: "Con Nerova: bokeh DSLR y contacto visual directo",
      beforeAlt: "Webcam tradicional: fondo plano y mirada desviada",
      beforeBadgeShort: "Webcam tradicional",
      beforeBadgeFull: "Webcam tradicional · Mirada desviada",
      afterBadgeShort: "Nerova Studio",
      afterBadgeFull: "Nerova Studio · Bokeh DSLR + Contacto visual",
      sliderAria: "Comparar webcam tradicional con Nerova Studio",
      dragHint: "Desliza para comparar antes y después",
      points: [
        { title: "Desenfoque DSLR sin halos", text: "Separación natural del fondo en tiempo real, sin bordes artificiales." },
        { title: "Luz, color y nitidez en vivo", text: "Retoques sutiles de iluminación, tono y detalle mientras hablas." },
        { title: "Encuadre y presets al instante", text: "Zoom, rotación y looks listos para cambiar con un clic." },
      ],
    },
    capabilities: {
      teleprompter: {
        eyebrow: "02 / TELEPROMPTER",
        imgAlt: "Smartphone montado sobre un monitor como cámara y teleprompter",
        badge: "SINCRONIZADO CON TU VOZ · CONTACTO VISUAL 100%",
        title: "El texto vive junto al lente. Avanza contigo.",
        text: "El guion se muestra pegado a la cámara frontal, en vertical u horizontal. Voice-Follow detecta lo que dices línea por línea y avanza a tu ritmo, sin controles manuales ni saltos bruscos.",
      },
      rag: {
        eyebrow: "03 / CONTEXTO EN VIVO",
        title: "Tu conocimiento, listo cuando surge la pregunta.",
        text: "Escucha el contexto de forma local, sin bots, y busca en milisegundos en tus battlecards y documentos privados. Te devuelve frases cortas y hablables en español, inglés o bilingüe.",
        windowTitle: "NEROVA · CONTEXTO EN VIVO",
        speakerLabel: "INTERLOCUTOR · AUDIO LOCAL · SIN BOT",
        speakerQuote: "«¿Cómo manejan la seguridad de los datos y el cumplimiento normativo?»",
        detectedLabel: "RAG PRIVADO · BATTLECARD DETECTADA",
        detectedMeta: "Seguridad y cumplimiento · versión del equipo de preventa",
        suggestionLabel: "SUGERENCIA PARA DECIR",
        suggestionQuote:
          "«Tus datos se procesan de forma local y no se almacenan. Si lo necesitas, te comparto el detalle técnico después de la llamada.»",
      },
      comparison: {
        title: "Copilotos en pantalla frente a Nerova.",
        othersCol: "COPILOTOS EN PANTALLA",
        nerovaCol: "NEROVA",
        rows: [
          { label: "Contacto visual", other: "Desvías la mirada a otra pantalla", nerova: "Texto junto al lente, mirada al frente" },
          { label: "Bots en la llamada", other: "Un bot entra a la reunión", nerova: "Ninguno: funciona como cámara estándar" },
          { label: "Timing de la ayuda", other: "Resúmenes después de la reunión", nerova: "Sugerencias en el segundo exacto" },
          { label: "Privacidad del audio", other: "Grabación y retención en la nube", nerova: "Local-first y Zero-Retention" },
        ],
      },
    },
    howItWorks: {
      eyebrow: "04 / CÓMO FUNCIONA",
      title: "Tres pasos para hablar con presencia de estudio.",
      steps: [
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
      ],
    },
    useCases: {
      eyebrow: "05 / CASOS DE USO",
      title: "Hecho para quienes viven de comunicar.",
      tablistAria: "Casos de uso",
      challengeHeading: "El reto",
      helpHeading: "Cómo ayuda Nerova",
      resultHeading: "Resultado",
      sourcePrefix: "FUENTE",
      langPrefix: "IDIOMA",
      cases: [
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
      ],
    },
    privacy: {
      eyebrow: "06 / PRIVACIDAD",
      title: "Privacidad por arquitectura. Elige dónde corre tu IA.",
      subtitle: "Nerova aparece como una cámara estándar: sin bots invitados y sin plugins invasivos en tus reuniones.",
      modes: [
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
      ],
    },
    pricing: {
      eyebrow: "07 / PLANES",
      title: "Elige cómo quieres usar Nerova.",
      subtitle: "Programa de Acceso Anticipado y Pilotos B2B.",
      popularBadge: "RECOMENDADO",
      plans: [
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
      ],
    },
    faq: {
      eyebrow: "08 / FAQ",
      title: "Preguntas frecuentes",
      moreLabel: "¿Tienes otra duda?",
      moreCta: "Escríbenos desde el formulario",
      items: [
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
      ],
    },
    contact: {
      eyebrow: "09 / CONTACTO",
      title: "Solicita una demo o acceso anticipado",
      bullets: [
        "Pilotos B2B para equipos de ventas, preventa y consultoría.",
        "Demos en vivo de la cámara de estudio y el teleprompter con Voice-Follow.",
        "Privacidad primero: opciones 100% locales y sin retención de audio.",
      ],
      fields: {
        name: "Nombre completo*",
        email: "Correo electrónico*",
        company: "Empresa / Rol",
        phone: "Teléfono / WhatsApp",
        interest: "¿Qué te interesa?*",
        interestPlaceholder: "Selecciona una opción",
        message: "Cuéntanos sobre tu caso de uso",
      },
      interests: [
        { value: "demo-b2b", label: "Demo para Equipo de Ventas / B2B" },
        { value: "acceso-anticipado", label: "Acceso Anticipado Individual (Pro / Creadores)" },
        { value: "enterprise-local", label: "Licenciamiento Enterprise / Despliegue Local" },
        { value: "byok-cloud", label: "BYOK / Nube de Inferencia Especializada" },
        { value: "alianzas", label: "Alianzas o Consultas Generales" },
      ],
      submitIdle: "Enviar solicitud",
      submitLoading: "Enviando...",
      statusOk: "¡Gracias! Recibimos tu solicitud y te contactaremos pronto.",
      statusError: "No pudimos enviar el formulario. Inténtalo de nuevo.",
      statusNetwork: "Error de red. Revisa tu conexión e inténtalo de nuevo.",
    },
    footer: {
      tagline: "Cámara virtual de estudio y teleprompter IA pegado al lente. Privacidad local-first y cero bots.",
      navHeading: "Navegación",
      accessHeading: "Acceso y demo",
      accessLinks: ["Solicitar Demo B2B", "Acceso Anticipado Individual", "Licenciamiento Enterprise"],
      rights: "Nerova. Todos los derechos reservados.",
      backToTop: "Volver arriba",
    },
  },
  en: {
    meta: {
      title: "Nerova — Studio Camera & Bot-Free AI Teleprompter",
      description:
        "Turn your smartphone into a DSLR-grade camera and a lens-hugging AI teleprompter that follows your voice in real time. Local-first privacy, BYOK, and zero bots in your calls.",
    },
    header: {
      nav: [
        { href: "#producto", label: "Studio" },
        { href: "#como-funciona", label: "How it works" },
        { href: "#casos-de-uso", label: "Use cases" },
        { href: "#privacidad", label: "Privacy" },
        { href: "#planes", label: "Pricing" },
        { href: "#faq", label: "FAQ" },
      ],
      cta: "Request Demo",
      homeAria: "Nerova — home",
      openMenuAria: "Open menu",
      closeMenuAria: "Close menu",
      langLabel: "Language",
    },
    hero: {
      badge: "STUDIO CAM · LENS TELEPROMPTER · 0 BOTS",
      h1Top: "Your smartphone is your studio.",
      h1Gradient: "Your voice guides the prompter.",
      subtitle:
        "Nerova turns the phone you already own into a DSLR-quality camera and a smart teleprompter anchored right next to the lens—with live knowledge and zero meeting bots.",
      ctaPrimary: "Request B2B Demo",
      ctaSecondary: "Early Access",
      imgAlt: "Professional maintaining direct eye contact with the lens on a video call, with DSLR-like background blur",
      prompterAria: "Advance teleprompter line",
      prompterTapHint: "Tap to advance",
      voiceFollow: "VOICE-FOLLOW",
      ragActive: "RAG ACTIVE",
      scenariosAria: "Sample scenarios",
      scenarios: [
        {
          id: "objecion",
          label: "B2B Objection",
          lines: [
            "I completely understand the concern around upfront budget.",
            "What teams consistently see is a much shorter sales cycle.",
            "Want me to show how it plugs into your current workflow?",
          ],
        },
        {
          id: "ingles",
          label: "Exec Pitch",
          lines: [
            "Thanks for joining—let me walk you through the rollout plan.",
            "Onboarding takes about three weeks with a dedicated solutions lead.",
            "Happy to dive into security or pricing at any point.",
          ],
        },
        {
          id: "webinar",
          label: "Webinar",
          lines: [
            "Today we are covering three ways to upgrade your on-camera presence.",
            "First: keeping natural eye contact with the lens without losing notes.",
            "Let us start with the biggest lever: crisp preparation.",
          ],
        },
      ],
      compatibleLabel: "Works as a standard camera across",
      platforms: ["Zoom", "Google Meet", "Microsoft Teams", "OBS Studio", "Browsers"],
    },
    showcase: {
      eyebrow: "01 / STUDIO QUALITY",
      title: "From flat webcam to DSLR presence. With the phone in your pocket.",
      afterAlt: "With Nerova: DSLR bokeh and direct eye contact",
      beforeAlt: "Traditional webcam: flat background and shifted gaze",
      beforeBadgeShort: "Standard webcam",
      beforeBadgeFull: "Standard webcam · Shifted gaze",
      afterBadgeShort: "Nerova Studio",
      afterBadgeFull: "Nerova Studio · DSLR Bokeh + Eye Contact",
      sliderAria: "Compare standard webcam with Nerova Studio",
      dragHint: "Drag to compare before and after",
      points: [
        { title: "Halo-free DSLR depth", text: "Natural background separation in real time without harsh cutout edges." },
        { title: "Live lighting, tone & crispness", text: "Subtle exposure, color balance, and clarity tuning while you speak." },
        { title: "Instant framing & presets", text: "Switch zoom, rotation, and studio looks in a single click." },
      ],
    },
    capabilities: {
      teleprompter: {
        eyebrow: "02 / TELEPROMPTER",
        imgAlt: "Smartphone mounted above a monitor acting as studio camera and teleprompter",
        badge: "SYNCED TO YOUR VOICE · 100% EYE CONTACT",
        title: "Your script lives at the lens. It moves with you.",
        text: "Text renders flush against your front camera in portrait or landscape. Voice-Follow tracks what you say line by line and advances at your natural pace—no clickers, no awkward scrolling.",
      },
      rag: {
        eyebrow: "03 / LIVE CONTEXT",
        title: "Your knowledge, ready the second a question lands.",
        text: "Listens locally with zero bots and searches your private battlecards and docs in milliseconds. Surfaces short, speakable lines in English, Spanish, or bilingual calls.",
        windowTitle: "NEROVA · LIVE CONTEXT",
        speakerLabel: "CALLER · LOCAL AUDIO · NO BOT",
        speakerQuote: "\"How do you handle customer data privacy and compliance audits?\"",
        detectedLabel: "PRIVATE RAG · BATTLECARD MATCHED",
        detectedMeta: "Security & Compliance · Presales Playbook v4",
        suggestionLabel: "READY TO SAY",
        suggestionQuote:
          "\"Audio stays ephemeral on-device with zero retention. I can send our technical architecture brief right after this call.\"",
      },
      comparison: {
        title: "Screen copilots vs. Nerova.",
        othersCol: "SCREEN COPILOTS",
        nerovaCol: "NEROVA",
        rows: [
          { label: "Eye contact", other: "Eyes dart to a side monitor", nerova: "Prompt hugs the lens; eyes stay forward" },
          { label: "Meeting bots", other: "A visible bot joins the call", nerova: "Zero bots: appears as a standard webcam" },
          { label: "Timing", other: "Post-call recap emails", nerova: "Speakable cues at the exact second needed" },
          { label: "Audio privacy", other: "Cloud recording & transcript storage", nerova: "Local-first & Zero-Retention" },
        ],
      },
    },
    howItWorks: {
      eyebrow: "04 / HOW IT WORKS",
      title: "Three steps to studio-grade presence.",
      steps: [
        {
          n: "01",
          title: "Pair your smartphone",
          text: "Your phone becomes a pro virtual webcam with DSLR bokeh, balanced lighting, and crisp framing ready for Meet, Zoom, Teams, or OBS.",
        },
        {
          n: "02",
          title: "Load your docs & pick your engine",
          text: "Import battlecards, scripts, pricing sheets, or private knowledge (RAG), and run 100% locally, with your own key (BYOK), or on Nerova Cloud.",
        },
        {
          n: "03",
          title: "Speak straight to the lens",
          text: "AI understands the conversation without injecting bots into the meeting, and your teleprompter flows seamlessly with your voice.",
        },
      ],
    },
    useCases: {
      eyebrow: "05 / USE CASES",
      title: "Built for teams who win by communicating clearly.",
      tablistAria: "Use cases",
      challengeHeading: "The challenge",
      helpHeading: "How Nerova helps",
      resultHeading: "Outcome",
      sourcePrefix: "SOURCE",
      langPrefix: "LANG",
      cases: [
        {
          id: "ventas",
          tab: "Sales & Presales",
          audience: "B2B · PRIORITY",
          challenge: "Pricing, security, or competitor objections mid-demo without looking away from the buyer.",
          help: "Battlecards and discovery prompts (MEDDIC/BANT) surface as concise phrases right beside the lens.",
          result: "Sharp, consistent answers and unwavering eye contact throughout the entire pitch.",
          source: "Battlecard · Pricing vs. Competitor",
          lang: "EN",
          line: "\"Let's compare total cost against the hours your team saves on every deal cycle.\"",
        },
        {
          id: "consultoria",
          tab: "Bilingual Consulting",
          audience: "B2B",
          challenge: "Delivering high-stakes proposals and executive reviews fluently in a second language.",
          help: "Natural EN ↔ ES phrasing in real time for demos, Q&A, and board updates.",
          result: "Confident delivery without glancing at off-screen cheat sheets.",
          source: "Commercial Proposal · Pilot Phases",
          lang: "EN",
          line: "\"We can launch a two-week pilot with zero disruption and review metrics together.\"",
        },
        {
          id: "regulado",
          tab: "Support & Regulated",
          audience: "B2B",
          challenge: "Confidential calls in finance, insurance, legal, or healthcare where bots and cloud recordings are banned.",
          help: "Zero bots, 100% local mode, and zero audio retention. Voice-Follow ensures mandatory disclosures are never missed.",
          result: "Cleaner compliance plus instant account, SLA, and renewal context.",
          source: "Compliance Guide · Mandatory Disclosures",
          lang: "EN",
          line: "\"Please note this call is informational and does not constitute personalized financial advice.\"",
        },
        {
          id: "creadores",
          tab: "Creators & Webinars",
          audience: "B2C · PROSUMER",
          challenge: "Recording scripted studio-quality video without buying a mirrorless camera, lens, and hardware prompter.",
          help: "Virtual DSLR camera and voice-driven script overlay combined in one workflow.",
          result: "Studio presence using the phone you already own, with natural delivery straight to lens.",
          source: "Script · Section 2 of 5",
          lang: "EN",
          line: "\"Now let's move to the second pillar: keeping your delivery conversational.\"",
        },
      ],
    },
    privacy: {
      eyebrow: "06 / PRIVACY",
      title: "Privacy by architecture. Choose where your AI runs.",
      subtitle: "Nerova shows up as a standard camera—no guest bots, no invasive meeting plugins.",
      modes: [
        {
          n: "01",
          title: "100% Local (On-Device)",
          text: "Ephemeral in-memory audio, local RAG, and on-device inference. Zero-Retention: nothing touches third parties.",
        },
        {
          n: "02",
          title: "BYOK (Bring Your Own Key)",
          text: "Plug in your own LLM provider or private corporate endpoint with zero vendor lock-in.",
        },
        {
          n: "03",
          title: "Nerova Cloud",
          text: "Specialized ultra-low-latency inference built for thin laptops without a dedicated GPU.",
        },
      ],
    },
    pricing: {
      eyebrow: "07 / PRICING",
      title: "Choose how you run Nerova.",
      subtitle: "Early Access Program & B2B Pilots.",
      popularBadge: "POPULAR",
      plans: [
        {
          name: "Starter / Free",
          tag: "PERSONAL",
          features: ["Smartphone virtual studio camera", "Essential lens teleprompter", "Clean feed, no heavy watermark"],
          cta: "Join Early Access",
          interest: "acceso-anticipado",
          primary: false,
        },
        {
          name: "Pro Individual",
          tag: "CREATORS · CONSULTANTS",
          features: ["Real-time studio lighting & bokeh", "Voice-Follow automatic tracking", "Local Knowledge Base (RAG)", "BYOK: local LLM or your own API"],
          cta: "Join Early Access",
          interest: "acceso-anticipado",
          primary: true,
        },
        {
          name: "Pro + Nerova Cloud",
          tag: "NO DEDICATED GPU",
          features: ["Everything in Pro", "Specialized inference cloud", "Ultra-low latency out of the box"],
          cta: "Ask about BYOK / Cloud",
          interest: "byok-cloud",
          primary: false,
        },
        {
          name: "Teams / Enterprise",
          tag: "B2B · TEAMS",
          features: ["Per-seat licensing", "Shared team battlecards & docs", "100% Local / Zero-Retention mode", "Admin controls & priority onboarding"],
          cta: "Request B2B Demo",
          interest: "demo-b2b",
          primary: false,
          b2b: true,
        },
      ],
    },
    faq: {
      eyebrow: "08 / FAQ",
      title: "Frequently asked questions",
      moreLabel: "Have another question?",
      moreCta: "Reach out via our contact form",
      items: [
        {
          q: "Can the other person tell I am using a teleprompter?",
          a: "No. Text sits directly beside your phone lens so your eye line stays natural and locked onto the listener. Voice-Follow advances smoothly as you speak with zero manual clicks.",
        },
        {
          q: "Does Nerova send a bot into my Zoom, Meet, or Teams calls?",
          a: "Never. Nerova operates as a standard virtual camera and listens to context locally. No bot or extra participant ever joins your call.",
        },
        {
          q: "How is the privacy of my calls and documents protected?",
          a: "You can run everything locally with ephemeral in-memory audio processing (Zero-Retention). Your documents and battlecards remain strictly under your control.",
        },
        {
          q: "Do I need a powerful GPU, or can I use BYOK or Nerova Cloud?",
          a: "If you have a capable GPU you can run completely locally. Otherwise, connect your own LLM provider via BYOK or use Nerova's low-latency inference cloud.",
        },
        {
          q: "Does it support sales teams with shared scripts and battlecards?",
          a: "Yes. Teams / Enterprise is designed for per-seat licenses, shared team knowledge bases, and centralized admin governance.",
        },
        {
          q: "What stage is Nerova in and how do I get access?",
          a: "Nerova is currently onboarding Early Access creators and B2B pilot teams. Request a live demo or join the waitlist using the form below.",
        },
      ],
    },
    contact: {
      eyebrow: "09 / CONTACT",
      title: "Request a demo or early access",
      bullets: [
        "B2B pilots tailored for sales, presales, and consulting teams.",
        "Live walkthroughs of the studio camera and Voice-Follow prompter.",
        "Privacy-first architecture: 100% local & Zero-Retention options.",
      ],
      fields: {
        name: "Full name*",
        email: "Work email*",
        company: "Company / Role",
        phone: "Phone / WhatsApp",
        interest: "What are you interested in?*",
        interestPlaceholder: "Select an option",
        message: "Tell us about your use case",
      },
      interests: [
        { value: "demo-b2b", label: "B2B / Sales Team Demo" },
        { value: "acceso-anticipado", label: "Individual Early Access (Pro / Creators)" },
        { value: "enterprise-local", label: "Enterprise Licensing / On-Premise" },
        { value: "byok-cloud", label: "BYOK / Specialized Inference Cloud" },
        { value: "alianzas", label: "Partnerships or General Inquiries" },
      ],
      submitIdle: "Send request",
      submitLoading: "Sending...",
      statusOk: "Thank you! We received your request and will reply shortly.",
      statusError: "Could not send the form. Please try again.",
      statusNetwork: "Network error. Check your connection and try again.",
    },
    footer: {
      tagline: "Studio virtual camera and lens-hugging AI teleprompter. Local-first privacy and zero bots.",
      navHeading: "Navigation",
      accessHeading: "Access & Demo",
      accessLinks: ["Request B2B Demo", "Individual Early Access", "Enterprise Licensing"],
      rights: "Nerova. All rights reserved.",
      backToTop: "Back to top",
    },
  },
  pt: {
    meta: {
      title: "Nerova — Câmera de Estúdio e Teleprompter IA sem Bots",
      description:
        "Transforme seu smartphone em uma câmera profissional estilo DSLR e em um teleprompter IA colado à lente que acompanha sua voz em tempo real. Privacidade local-first, BYOK e zero bots.",
    },
    header: {
      nav: [
        { href: "#producto", label: "Estúdio" },
        { href: "#como-funciona", label: "Como funciona" },
        { href: "#casos-de-uso", label: "Casos de uso" },
        { href: "#privacidad", label: "Privacidade" },
        { href: "#planes", label: "Planos" },
        { href: "#faq", label: "FAQ" },
      ],
      cta: "Solicitar Demo",
      homeAria: "Nerova — início",
      openMenuAria: "Abrir menu",
      closeMenuAria: "Fechar menu",
      langLabel: "Idioma",
    },
    hero: {
      badge: "STUDIO CAM · TELEPROMPTER NA LENTE · 0 BOTS",
      h1Top: "Seu smartphone é o seu estúdio.",
      h1Gradient: "Sua voz guia o teleprompter.",
      subtitle:
        "A Nerova transforma o celular que você já tem em uma câmera estilo DSLR e em um teleprompter inteligente colado à lente, com contexto ao vivo e sem bots nas suas chamadas.",
      ctaPrimary: "Solicitar Demo B2B",
      ctaSecondary: "Acesso Antecipado",
      imgAlt: "Profissional olhando diretamente para a lente durante uma videochamada, com fundo desfocado estilo DSLR",
      prompterAria: "Avançar linha do teleprompter",
      prompterTapHint: "Toque para avançar",
      voiceFollow: "VOICE-FOLLOW",
      ragActive: "RAG ATIVO",
      scenariosAria: "Cenários de exemplo",
      scenarios: [
        {
          id: "objecion",
          label: "Objeção B2B",
          lines: [
            "Entendo perfeitamente a preocupação com o investimento inicial.",
            "O que nossos clientes veem é um ciclo de vendas muito mais curto.",
            "Posso mostrar como isso se encaixa no seu fluxo atual?",
          ],
        },
        {
          id: "ingles",
          label: "Demo em inglês",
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
            "Hoje vamos ver três formas de elevar sua presença na câmera.",
            "A primeira: manter contato visual com a lente sem perder suas notas.",
            "Vamos começar pelo mais importante: a preparação.",
          ],
        },
      ],
      compatibleLabel: "Compatível como câmera padrão em",
      platforms: ["Zoom", "Google Meet", "Microsoft Teams", "OBS Studio", "Navegadores"],
    },
    showcase: {
      eyebrow: "01 / QUALIDADE DE ESTÚDIO",
      title: "De webcam sem graça à presença DSLR. Com o celular que você já tem.",
      afterAlt: "Com Nerova: bokeh DSLR e contato visual direto",
      beforeAlt: "Webcam tradicional: fundo plano e olhar desviado",
      beforeBadgeShort: "Webcam comum",
      beforeBadgeFull: "Webcam tradicional · Olhar desviado",
      afterBadgeShort: "Nerova Studio",
      afterBadgeFull: "Nerova Studio · Bokeh DSLR + Contato visual",
      sliderAria: "Comparar webcam tradicional com Nerova Studio",
      dragHint: "Arraste para comparar antes e depois",
      points: [
        { title: "Desfoque DSLR sem halos", text: "Separação natural do fundo em tempo real, sem recortes artificiais." },
        { title: "Luz, cor e nitidez ao vivo", text: "Ajustes sutis de exposição, tom e detalhe enquanto você fala." },
        { title: "Enquadramento e presets na hora", text: "Zoom, rotação e estilos prontos para alternar com um clique." },
      ],
    },
    capabilities: {
      teleprompter: {
        eyebrow: "02 / TELEPROMPTER",
        imgAlt: "Smartphone montado sobre um monitor funcionando como câmera e teleprompter",
        badge: "SINCRONIZADO COM SUA VOZ · CONTATO VISUAL 100%",
        title: "O texto vive junto à lente. Avança com você.",
        text: "O roteiro fica posicionado rente à câmera frontal, na vertical ou horizontal. O Voice-Follow acompanha o que você diz linha por linha e avança no seu ritmo, sem controles manuais.",
      },
      rag: {
        eyebrow: "03 / CONTEXTO AO VIVO",
        title: "Seu conhecimento, pronto quando a pergunta surge.",
        text: "Ouve o contexto localmente, sem bots, e busca em milissegundos nos seus battlecards e documentos privados. Entrega frases curtas e naturais em português, espanhol ou inglês.",
        windowTitle: "NEROVA · CONTEXTO AO VIVO",
        speakerLabel: "INTERLOCUTOR · ÁUDIO LOCAL · SEM BOT",
        speakerQuote: "«Como vocês lidam com a privacidade dos dados e conformidade?»",
        detectedLabel: "RAG PRIVADO · BATTLECARD DETECTADO",
        detectedMeta: "Segurança e conformidade · guia da equipe de pré-venda",
        suggestionLabel: "SUGESTÃO PARA FALAR",
        suggestionQuote:
          "«Os dados são processados localmente sem armazenamento. Posso enviar o resumo técnico logo após a chamada.»",
      },
      comparison: {
        title: "Copilotos na tela vs. Nerova.",
        othersCol: "COPILOTOS NA TELA",
        nerovaCol: "NEROVA",
        rows: [
          { label: "Contato visual", other: "Você desvia o olhar para outra tela", nerova: "Texto junto à lente, olhar direto" },
          { label: "Bots na reunião", other: "Um bot entra na chamada", nerova: "Zero bots: câmera padrão do sistema" },
          { label: "Momento da ajuda", other: "Resumos após o fim da reunião", nerova: "Sugestões no segundo exato" },
          { label: "Privacidade de áudio", other: "Gravação e retenção na nuvem", nerova: "Local-first e Zero-Retention" },
        ],
      },
    },
    howItWorks: {
      eyebrow: "04 / COMO FUNCIONA",
      title: "Três passos para falar com presença de estúdio.",
      steps: [
        {
          n: "01",
          title: "Conecte seu smartphone",
          text: "Seu celular vira uma webcam profissional com desfoque DSLR, luz equilibrada e enquadramento pronto para Meet, Zoom, Teams ou OBS.",
        },
        {
          n: "02",
          title: "Carregue sua base e escolha o motor",
          text: "Importe battlecards, roteiros, tabelas ou documentos privados (RAG) e rode 100% local, com sua chave (BYOK) ou na Nerova Cloud.",
        },
        {
          n: "03",
          title: "Fale olhando sempre para a lente",
          text: "A IA entende a conversa sem colocar bots na chamada e o teleprompter acompanha o ritmo natural da sua voz.",
        },
      ],
    },
    useCases: {
      eyebrow: "05 / CASOS DE USO",
      title: "Feito para quem vive de se comunicar bem.",
      tablistAria: "Casos de uso",
      challengeHeading: "O desafio",
      helpHeading: "Como a Nerova ajuda",
      resultHeading: "Resultado",
      sourcePrefix: "FONTE",
      langPrefix: "IDIOMA",
      cases: [
        {
          id: "ventas",
          tab: "Vendas & Pré-venda",
          audience: "B2B · PRIORITÁRIO",
          challenge: "Objeções de preço, segurança ou concorrência no meio da demo, sem poder desviar o olhar do cliente.",
          help: "Battlecards e roteiros de descoberta (MEDDIC/BANT) aparecem em frases curtas ao lado da lente.",
          result: "Respostas seguras e contato visual firme durante toda a apresentação.",
          source: "Battlecard · Preço vs. Concorrência",
          lang: "PT",
          line: "«Vamos comparar o custo total com o tempo que sua equipe economiza em cada ciclo.»",
        },
        {
          id: "consultoria",
          tab: "Consultoria Bilíngue",
          audience: "B2B",
          challenge: "Apresentar propostas e demos para clientes internacionais com confiança em outro idioma.",
          help: "Frases naturais em tempo real para demos, propostas e reuniões executivas.",
          result: "Comunicação fluida sem depender de colas em outra tela.",
          source: "Proposta comercial · Fases do piloto",
          lang: "EN",
          line: "«We can start with a two-week pilot and review the results together.»",
        },
        {
          id: "regulado",
          tab: "Suporte & Regulado",
          audience: "B2B",
          challenge: "Chamadas confidenciais em finanças, seguros, jurídico ou saúde onde bots e gravações são proibidos.",
          help: "Zero bots, modo 100% local e sem retenção de áudio. O Voice-Follow garante avisos obrigatórios.",
          result: "Conformidade garantida com contexto da conta e SLAs sempre à mão.",
          source: "Guia de conformidade · Avisos legais",
          lang: "PT",
          line: "«Esta conversa tem caráter informativo e não constitui recomendação financeira.»",
        },
        {
          id: "creadores",
          tab: "Criadores & Webinars",
          audience: "B2C · PROSUMER",
          challenge: "Gravar com visual de estúdio seguindo roteiro sem comprar câmera cara, lente e teleprompter físico.",
          help: "Câmera DSLR virtual e roteiro guiado por voz em uma única ferramenta.",
          result: "Qualidade de estúdio com o celular que você já possui, olhando direto na lente.",
          source: "Roteiro · Bloco 2 de 5",
          lang: "PT",
          line: "«Agora vamos para a segunda chave: manter a naturalidade na entrega.»",
        },
      ],
    },
    privacy: {
      eyebrow: "06 / PRIVACIDADE",
      title: "Privacidade por arquitetura. Escolha onde sua IA roda.",
      subtitle: "A Nerova aparece como uma câmera comum: sem bots convidados nem plugins invasivos nas reuniões.",
      modes: [
        {
          n: "01",
          title: "100% Local (On-Device)",
          text: "Áudio efêmero na memória, RAG e inferência locais. Zero-Retention: nada sai para terceiros.",
        },
        {
          n: "02",
          title: "BYOK (Bring Your Own Key)",
          text: "Conecte seu próprio provedor de LLM ou endpoint privado, sem ficar preso a um fornecedor.",
        },
        {
          n: "03",
          title: "Nerova Cloud",
          text: "Inferência dedicada de ultrabaixa latência para notebooks sem GPU dedicada.",
        },
      ],
    },
    pricing: {
      eyebrow: "07 / PLANOS",
      title: "Escolha como quer usar a Nerova.",
      subtitle: "Programa de Acesso Antecipado e Pilotos B2B.",
      popularBadge: "RECOMENDADO",
      plans: [
        {
          name: "Starter / Free",
          tag: "USO PESSOAL",
          features: ["Câmera virtual com smartphone", "Teleprompter essencial", "Sem marca d'água invasiva"],
          cta: "Entrar no Acesso Antecipado",
          interest: "acceso-anticipado",
          primary: false,
        },
        {
          name: "Pro Individual",
          tag: "CRIADORES · CONSULTORES",
          features: ["Efeitos de estúdio em tempo real", "Seguimento de voz (Voice-Follow)", "Base de conhecimento local (RAG)", "BYOK: seu LLM local ou API"],
          cta: "Entrar no Acesso Antecipado",
          interest: "acceso-anticipado",
          primary: true,
        },
        {
          name: "Pro + Nerova Cloud",
          tag: "SEM GPU DEDICADA",
          features: ["Tudo do plano Pro", "Nuvem de inferência dedicada", "Latência ultrabaixa pronta para usar"],
          cta: "Consultar BYOK / Cloud",
          interest: "byok-cloud",
          primary: false,
        },
        {
          name: "Teams / Enterprise",
          tag: "B2B · EQUIPES",
          features: ["Licenças por usuário", "Battlecards compartilhadas da equipe", "Modo 100% local / Zero-Retention", "Gestão administrativa e suporte dedicado"],
          cta: "Solicitar Demo B2B",
          interest: "demo-b2b",
          primary: false,
          b2b: true,
        },
      ],
    },
    faq: {
      eyebrow: "08 / FAQ",
      title: "Perguntas frequentes",
      moreLabel: "Ficou com alguma dúvida?",
      moreCta: "Fale conosco pelo formulário",
      items: [
        {
          q: "A outra pessoa percebe que estou usando um teleprompter?",
          a: "Não. O texto fica posicionado colado à lente da câmera, mantendo seu olhar natural para o interlocutor. O texto avança com sua voz, sem cliques manuais.",
        },
        {
          q: "A Nerova coloca algum bot nas minhas chamadas do Zoom, Meet ou Teams?",
          a: "Não. A Nerova funciona como uma câmera virtual padrão e escuta o contexto localmente. Nenhum bot entra na reunião.",
        },
        {
          q: "Como funciona a privacidade das minhas reuniões e documentos?",
          a: "Você pode rodar tudo localmente, processando o áudio em memória sem gravar (Zero-Retention). Seus arquivos e battlecards ficam sob seu controle.",
        },
        {
          q: "Preciso de uma GPU potente ou posso usar BYOK ou a Nerova Cloud?",
          a: "Se tiver uma GPU dedicada, pode rodar tudo local. Caso contrário, conecte seu próprio provedor via BYOK ou use a nuvem de baixa latência da Nerova.",
        },
        {
          q: "Serve para equipes comerciais com roteiros e battlecards compartilhados?",
          a: "Sim. O plano Teams / Enterprise foi pensado para licenças por assento, bases compartilhadas pela equipe e controle administrativo.",
        },
        {
          q: "Em que fase está o produto e como peço acesso?",
          a: "A Nerova está em Acesso Antecipado e pilotos B2B. Solicite uma demonstração ou entre na lista pelo formulário de contato.",
        },
      ],
    },
    contact: {
      eyebrow: "09 / CONTATO",
      title: "Solicite uma demo ou acesso antecipado",
      bullets: [
        "Pilotos B2B para equipes de vendas, pré-venda e consultoria.",
        "Demonstrações ao vivo da câmera de estúdio e teleprompter com Voice-Follow.",
        "Privacidade em primeiro lugar: opções 100% locais e sem retenção de áudio.",
      ],
      fields: {
        name: "Nome completo*",
        email: "E-mail profissional*",
        company: "Empresa / Cargo",
        phone: "Telefone / WhatsApp",
        interest: "O que você procura?*",
        interestPlaceholder: "Selecione uma opção",
        message: "Conte sobre o seu caso de uso",
      },
      interests: [
        { value: "demo-b2b", label: "Demo para Equipe de Vendas / B2B" },
        { value: "acceso-anticipado", label: "Acesso Antecipado Individual (Pro / Criadores)" },
        { value: "enterprise-local", label: "Licenciamento Enterprise / Implantação Local" },
        { value: "byok-cloud", label: "BYOK / Nuvem de Inferência Dedicada" },
        { value: "alianzas", label: "Parcerias ou Dúvidas Gerais" },
      ],
      submitIdle: "Enviar solicitação",
      submitLoading: "Enviando...",
      statusOk: "Obrigado! Recebemos sua solicitação e entraremos em contato em breve.",
      statusError: "Não foi possível enviar o formulário. Tente novamente.",
      statusNetwork: "Erro de rede. Verifique sua conexão e tente novamente.",
    },
    footer: {
      tagline: "Câmera virtual de estúdio e teleprompter IA colado à lente. Privacidade local-first e zero bots.",
      navHeading: "Navegação",
      accessHeading: "Acesso e demo",
      accessLinks: ["Solicitar Demo B2B", "Acesso Antecipado Individual", "Licenciamento Enterprise"],
      rights: "Nerova. Todos os direitos reservados.",
      backToTop: "Voltar ao topo",
    },
  },
};
