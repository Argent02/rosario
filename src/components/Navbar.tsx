"use client";

import { useState, useEffect, useRef, useCallback } from "react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Visit", href: "#visit" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMobile = useCallback(() => {
    setMobileOpen(false);
    toggleRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        closeMobile();
        return;
      }

      if (e.key !== "Tab") return;

      const focusable = menuRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])'
      );
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    const firstLink = menuRef.current?.querySelector<HTMLElement>("a[href]");
    setTimeout(() => firstLink?.focus(), 100);

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen, closeMobile]);

  return (
    <nav
      role="navigation"
      aria-label="Main navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-dark/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        <a
          href="#"
          className="font-serif text-2xl font-bold text-gold tracking-wide"
          aria-label="Rosario's — back to top"
        >
          Rosario&apos;s
        </a>

        {/* Desktop navigation */}
        <div className="hidden md:flex items-center gap-8" role="menubar">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              role="menuitem"
              className="text-sm uppercase tracking-widest text-cream/70 hover:text-gold focus-visible:text-gold focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold/50 focus-visible:ring-offset-2 focus-visible:ring-offset-dark rounded-sm transition-colors duration-300 px-1 py-0.5"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            role="menuitem"
            className="ml-4 px-6 py-2 bg-gold text-dark text-sm font-semibold uppercase tracking-wider rounded-sm hover:bg-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-dark transition-colors duration-300"
          >
            Reserve
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          ref={toggleRef}
          className="md:hidden flex flex-col gap-1.5 p-2 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold/50 rounded-sm"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          <span
            className={`block w-6 h-0.5 bg-cream transition-all duration-300 ${
              mobileOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-cream transition-all duration-300 ${
              mobileOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-cream transition-all duration-300 ${
              mobileOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        ref={menuRef}
        role="menu"
        aria-hidden={!mobileOpen}
        className={`md:hidden overflow-hidden transition-all duration-500 bg-dark/95 backdrop-blur-md ${
          mobileOpen ? "max-h-96 border-t border-warm-gray" : "max-h-0"
        }`}
      >
        <div className="px-6 py-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              role="menuitem"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={closeMobile}
              className="text-sm uppercase tracking-widest text-cream/70 hover:text-gold focus-visible:text-gold focus-visible:outline-none transition-colors py-1"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            role="menuitem"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={closeMobile}
            className="mt-2 px-6 py-3 bg-gold text-dark text-sm font-semibold uppercase tracking-wider rounded-sm text-center hover:bg-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-dark transition-colors"
          >
            Reserve a Table
          </a>
        </div>
      </div>
    </nav>
  );
}
