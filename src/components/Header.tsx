"use client";

// Encabezado minimalista con navegación de producto y CTA.

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FiMenu, FiX } from "react-icons/fi";

export const NAV_LINKS = [
  { href: "#producto", label: "Estudio" },
  { href: "#como-funciona", label: "Cómo funciona" },
  { href: "#casos-de-uso", label: "Casos de uso" },
  { href: "#privacidad", label: "Privacidad" },
  { href: "#planes", label: "Planes" },
  { href: "#faq", label: "FAQ" },
];

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-studioBlack/75 backdrop-blur-2xl border-b border-white/[0.07]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2" aria-label="Nerova — inicio">
          <Image src="/images/logo.png" alt="" width={28} height={28} className="object-contain" />
          <span className="font-semibold tracking-tight text-studioInk">Nerova</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8 text-sm text-zinc-400">
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-white transition-colors">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="#contact"
            className="hidden sm:inline-flex rounded-full bg-studioInk px-4 py-1.5 text-sm font-medium text-studioBlack hover:bg-white transition-colors"
          >
            Solicitar Demo
          </Link>
          <button
            type="button"
            className="lg:hidden p-2 rounded-md text-white hover:bg-white/10 transition-colors"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" className="lg:hidden border-t border-white/[0.07] px-4 py-4 flex flex-col gap-1 text-zinc-300">
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-md px-3 py-2 hover:bg-white/[0.06]">
              {l.label}
            </Link>
          ))}
          <Link
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-2 text-center rounded-full bg-studioInk px-5 py-2.5 font-medium text-studioBlack"
          >
            Solicitar Demo
          </Link>
        </nav>
      )}
    </header>
  );
};

export default Header;
