"use client";

import { useState } from "react";
import { journeyConfig } from "@/data/journey";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: "Jornada", href: "#journey" },
    { label: "Mapa", href: "#map" },
    { label: "Marcos", href: "#milestones" },
    { label: "Galeria", href: "#gallery" },
    { label: "Apoiar", href: "#support" },
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-900/70 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* LOGO */}
          <a
            href="#"
            className="text-xl md:text-2xl font-bold tracking-tight bg-gradient-to-r from-amber-400 via-orange-500 to-amber-600 bg-clip-text text-transparent"
          >
            {journeyConfig.projectName}
          </a>

          {/* NAV DESKTOP */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-slate-300 hover:text-amber-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA + MOBILE BUTTON */}
          <div className="flex items-center gap-3">

            {/* INSTAGRAM */}
            <a
              href={journeyConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 text-sm px-4 py-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-400 hover:to-amber-500 text-white font-semibold transition-all shadow-lg hover:shadow-orange-500/40"
            >
              📸 Instagram
            </a>

            {/* BOTÃO MOBILE */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 rounded-lg text-slate-300 hover:text-amber-400 hover:bg-white/5 transition"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* MENU MOBILE (AGORA CORRETO) */}
        {menuOpen && (
          <div className="md:hidden pb-4 pt-2 space-y-2 border-t border-white/5">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-2 text-sm text-slate-300 hover:text-amber-400 hover:bg-white/5 rounded-lg transition"
              >
                {link.label}
              </a>
            ))}

            <a
              href={journeyConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center mt-3 mx-4 px-4 py-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-600 text-white font-semibold"
            >
              📸 Instagram
            </a>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;