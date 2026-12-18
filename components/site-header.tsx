"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

type SiteHeaderProps = { active?: "home" | "catalog" | "about" };

export function SiteHeader({ active }: SiteHeaderProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeMenu = () => setOpen(false);
  const contactPath = active === "home" ? "#contact" : "/#contact";
  const isDarkHero = active === "home";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`site-header-wrap ${isDarkHero ? "is-dark" : "is-light"} ${
        scrolled ? "is-scrolled" : ""
      }`}
    >
      <header className="site-header">
        <a className="brand" href="/" aria-label="Bangun PS beranda" onClick={closeMenu}>
          <img className="brand-logo-img" src="/logo.jpg" alt="Logo CV PS Bangun Jaya Lestari" />
          <strong>Bangun PS</strong>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Tutup menu" : "Buka menu"}</span>
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>

        <nav className={open ? "is-open" : ""} id="main-nav" aria-label="Navigasi utama">
          <a className={active === "home" ? "is-active" : ""} href="/" onClick={closeMenu}>Beranda</a>
          <a className={active === "catalog" ? "is-active" : ""} href="/catalog" onClick={closeMenu}>Produk</a>
          <a className={active === "about" ? "is-active" : ""} href="/about" onClick={closeMenu}>Tentang</a>
          <a href={contactPath} onClick={closeMenu}>Kontak</a>
        </nav>
      </header>
    </div>
  );
}
