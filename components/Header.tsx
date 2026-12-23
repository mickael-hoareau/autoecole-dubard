"use client";

import { useEffect, useState, useCallback } from "react";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const closeMenu = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.6);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, closeMenu]);

  return (
    <header className={`header ${scrolled ? "header--scrolled" : ""}`}>
      <div className="header__inner">
        {/* MARQUE */}
        <div className="header__brand">
          <div className="logo">
            <div className="logo__mark">D</div>
            <div className="logo__text">
              <span className="logo__line-1">AUTO-ÉCOLE</span>
              <span className="logo__line-2">DUBARD</span>
            </div>
          </div>
        </div>

        {/* NAVIGATION */}
        <nav
          className={`nav ${open ? "nav--open" : ""}`}
          aria-label="Navigation principale"
        >
          <a href="#hero" className="nav__link">
            Accueil
          </a>
          <a href="#code" className="nav__link">
            Code
          </a>
          <a href="#permis-b" className="nav__link">
            Permis B
          </a>
          <a href="#accompagnee" className="nav__link">
            Accompagnée
          </a>
          <a href="/informations" className="nav__link">
            Informations
          </a>

          {/* CONTACT MOBILE DANS LE MENU */}
          <div className="nav__mobile-contact">
            <a href="tel:0262261157" className="nav__mobile-contact-link">
              <span aria-hidden="true">📞</span> Appeler : 0262 26 11 57
            </a>
            <a
              href="https://wa.me/262262261157"
              target="_blank"
              rel="noopener noreferrer"
              className="nav__mobile-contact-link"
            >
              <span aria-hidden="true">💬</span> WhatsApp direct
            </a>
          </div>

          {/* CTA MOBILE */}
          <a href="#contact" className="nav__cta nav__cta--mobile">
            Être rappelé(e)
            <span>↗</span>
          </a>
        </nav>

        {/* BLOC CONTACT + CTA (DESKTOP) */}
        <div className="header__right">
          <a href="tel:0262261157" className="header__phone">
            <span className="header__phone-label">Appeler</span>
            <span className="header__phone-number">0262 26 11 57</span>
          </a>

          <a
            href="https://wa.me/262262261157"
            target="_blank"
            rel="noopener noreferrer"
            className="header__whatsapp-pill"
          >
            <span className="header__whatsapp-dot" />
            <span className="header__whatsapp-text">WhatsApp</span>
          </a>

          <a href="#contact" className="nav__cta nav__cta--desktop">
            Être rappelé(e)
            <span>↗</span>
          </a>
        </div>

        {/* TOGGLE MOBILE */}
        <button
          className="nav-toggle"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <div className="nav-toggle__icon" />
        </button>
      </div>
    </header>
  );
}
