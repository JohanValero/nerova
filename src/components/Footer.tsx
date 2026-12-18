"use client";

// Pie de página sobrio con selector de idioma.

import Link from "next/link";
import Image from "next/image";
import { FiArrowUp } from "react-icons/fi";
import { useLanguage } from "@/i18n/LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-studioBlack text-zinc-400">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-2.5 mb-3">
            <Image src="/images/logo.png" alt="" width={28} height={28} className="object-contain" />
            <span className="font-semibold tracking-tight text-studioInk">Nerova</span>
          </div>
          <p className="text-sm max-w-xs leading-relaxed">{t.footer.tagline}</p>
          <div className="mt-5">
            <LanguageSwitcher />
          </div>
        </div>

        <div>
          <h2 className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-4">{t.footer.navHeading}</h2>
          <ul className="space-y-2.5 text-sm">
            {t.header.nav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-4">{t.footer.accessHeading}</h2>
          <ul className="space-y-2.5 text-sm">
            {t.footer.accessLinks.map((l) => (
              <li key={l}>
                <Link href="#contact" className="hover:text-white transition-colors">
                  {l}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/[0.08]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-zinc-500">
          <p>
            © {new Date().getFullYear()} {t.footer.rights}
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="min-h-[36px] inline-flex items-center gap-2 hover:text-white transition-colors"
          >
            <FiArrowUp aria-hidden="true" />
            {t.footer.backToTop}
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
