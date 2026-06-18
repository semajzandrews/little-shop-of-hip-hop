"use client";

import { useEffect, useState } from "react";
import { SHOP } from "./data";

const LINKS = [
  { href: "#rack", label: "The Rack" },
  { href: "#boogie", label: "Boogie" },
  { href: "#inside", label: "Inside" },
  { href: "#visit", label: "Visit" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? "nav-on" : ""}`}>
      <div className="nav-inner">
        <a href="#top" className="wordmark" aria-label="Little Shop of Hip-Hop, home">
          <span className="wm-1">LITTLE SHOP</span>
          <span className="wm-2">
            of <span className="wm-dot" /> HIP-HOP
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <a href={SHOP.phoneHref} className="nav-cta">
          Call the shop
        </a>

        <button
          className="nav-burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={open ? "x" : ""} />
        </button>
      </div>

      {open && (
        <div className="nav-sheet" onClick={() => setOpen(false)}>
          {LINKS.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
          <a href={SHOP.phoneHref} className="sheet-cta">
            Call {SHOP.phone}
          </a>
        </div>
      )}
    </header>
  );
}
