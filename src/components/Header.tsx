"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FiMenu, FiX } from "react-icons/fi";
import { useLanguage } from "@/i18n/LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";

const Header = () => {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  return (
    <header className="sticky top-0 z-50 bg-studioBlack/80 backdrop-blur-2xl border-b border-white/[0.07]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2.5 shrink-0" aria-label={t.header.homeAria}>
          <Image src="/images/logo.png" alt="" width={28} height={28} className="object-contain" />
          <span className="font-semibold tracking-tight text-studioInk text-base">Nerova</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7 text-sm text-zinc-400">
          {t.header.nav.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-white transition-colors whitespace-nowrap">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>
          <Link
            href="#contact"
            className="hidden sm:inline-flex items-center min-h-[38px] rounded-full bg-studioInk px-4 py-1.5 text-sm font-medium text-studioBlack hover:bg-white transition-colors whitespace-nowrap"
          >
            {t.header.cta}
          </Link>
          <button
            type="button"
            className="lg:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-white hover:bg-white/10 transition-colors"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? t.header.closeMenuAria : t.header.openMenuAria}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          className="lg:hidden border-t border-white/[0.08] bg-studioCharcoal/95 backdrop-blur-2xl px-4 py-4 flex flex-col gap-1 text-zinc-200"
        >
          {t.header.nav.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="min-h-[44px] flex items-center rounded-xl px-3 py-2 text-base hover:bg-white/[0.06] transition-colors"
            >
              {l.label}
            </Link>
          ))}

          <div className="my-2 flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.02] px-3 py-2.5">
            <span className="font-mono text-xs tracking-wider text-zinc-400 uppercase">{t.header.langLabel}</span>
            <LanguageSwitcher compact />
          </div>

          <Link
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-1 min-h-[46px] flex items-center justify-center rounded-full bg-studioInk px-5 py-3 text-base font-medium text-studioBlack hover:bg-white transition-colors"
          >
            {t.header.cta}
          </Link>
        </nav>
      )}
    </header>
  );
};

export default Header;
