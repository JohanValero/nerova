"use client";

import { FiGlobe } from "react-icons/fi";
import { LOCALES } from "@/i18n/translations";
import { useLanguage } from "@/i18n/LanguageContext";

type Props = {
  compact?: boolean;
};

export default function LanguageSwitcher({ compact = false }: Props) {
  const { locale, setLocale, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.header.langLabel}
      className="inline-flex items-center gap-0.5 rounded-full border border-white/[0.1] bg-white/[0.04] p-0.5"
    >
      {!compact && <FiGlobe className="ml-2 mr-1 text-zinc-400 text-xs shrink-0" aria-hidden="true" />}
      {LOCALES.map((item) => {
        const active = locale === item.code;
        return (
          <button
            key={item.code}
            type="button"
            onClick={() => setLocale(item.code)}
            aria-pressed={active}
            title={item.name}
            className={`min-h-[30px] rounded-full px-2.5 py-1 font-mono text-[11px] tracking-wider transition-colors ${
              active
                ? "bg-studioInk text-studioBlack font-semibold"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
