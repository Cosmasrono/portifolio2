"use client";
import { useState, useEffect } from "react";
import { Menu, X, FileText } from "lucide-react";
import CVModal from "./CVModal";

interface NavLink {
  href: string;
  label: string;
}

const links: NavLink[] = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#blog", label: "Blog" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <CVModal open={cvOpen} onClose={() => setCvOpen(false)} />
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3 glass border-b border-border" : "py-5 bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-5 flex items-center justify-between">
        <a href="#top" className="font-display text-lg font-bold tracking-tight">
          <span className="text-neon">{"<"}</span>
          CR
          <span className="text-neon">{"/>"}</span>
        </a>

        <ul className="hidden md:flex items-center gap-7 text-sm text-muted">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-neon transition-colors duration-200">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => setCvOpen(true)}
            className="inline-flex items-center gap-1.5 font-display text-sm px-4 py-2 rounded-md border border-border glass text-muted hover:text-neon hover:border-neon/40 transition-colors"
          >
            <FileText size={14} /> Resume
          </button>
          <a
            href="#contact"
            className="inline-flex font-display text-sm px-4 py-2 rounded-md border border-neon/40 text-neon hover:bg-neon/10 transition-colors"
          >
            Let&apos;s talk
          </a>
        </div>

        <button
          className="md:hidden text-neon"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden glass border-t border-border mt-3">
          <ul className="flex flex-col px-5 py-4 gap-4 text-muted">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block hover:text-neon transition-colors"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <button
                onClick={() => { setOpen(false); setCvOpen(true); }}
                className="flex items-center gap-2 text-neon hover:opacity-80 transition-opacity"
              >
                <FileText size={14} /> View Resume
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
    </>
  );
}
