"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { contactEmail } from "@/lib/contact";

const links = [
  { href: "#inicio", label: "Visão geral" },
  { href: "#digital-twin", label: "Digital Twin" },
  { href: "#edge", label: "Predict Edge" },
  { href: "#plataforma", label: "Plataforma" },
  { href: "#contato", label: "Contato" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      setMenuOpen(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? "site-header--solid" : ""} ${menuOpen ? "site-header--open" : ""}`}>
      <div className="header-inner">
        <a href="#inicio" className="brand-lockup" aria-label="PredictDT — início" onClick={() => setMenuOpen(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/predictdt-symbol.png" alt="" width="38" height="38" />
          <span className="brand-divider" aria-hidden="true" />
          <span className="brand-name">Predict<b>DT</b></span>
        </a>

        <nav className="desktop-nav" aria-label="Navegação principal">
          {links.map((link) => (
            <a href={link.href} key={link.href}>{link.label}</a>
          ))}
        </nav>

        <a className="header-cta" href={`mailto:${contactEmail}`}>
          Solicitar demonstração <ArrowUpRight size={14} strokeWidth={1.7} aria-hidden="true" />
        </a>

        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      <div className="mobile-panel" aria-hidden={!menuOpen}>
        <nav aria-label="Navegação móvel">
          {links.map((link) => (
            <a href={link.href} key={link.href} onClick={() => setMenuOpen(false)}><span>{link.label}</span></a>
          ))}
        </nav>
        <a className="mobile-cta" href={`mailto:${contactEmail}`}>Solicitar demonstração <ArrowUpRight size={16} aria-hidden="true" /></a>
      </div>
    </header>
  );
}
