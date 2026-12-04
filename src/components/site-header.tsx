"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { nav } from "@/content/home";

/** Placeholder mark and wordmark until the client supplies logo files. */
export function Wordmark({ className = "", tone = "ink" }: { className?: string; tone?: "ink" | "paper" }) {
  return (
    <span className={`flex items-center gap-2.5 ${tone === "ink" ? "text-ink" : "text-paper"} ${className}`}>
      <svg viewBox="0 0 28 28" className="size-6" aria-hidden>
        <path d="M14 2 26 9 14 16 2 9Z" fill="var(--color-sand)" />
        <path d="M14 7.5 26 14.5 14 21.5 2 14.5Z" fill="var(--color-bronze)" opacity="0.9" />
        <path d="M14 13 26 20 14 27 2 20Z" fill="var(--color-gold)" />
      </svg>
      <span className="font-serif text-[1.65rem] leading-none font-medium tracking-[0.02em] uppercase">
        Alimentar
      </span>
    </span>
  );
}

const left = nav.slice(0, 4);
const right = nav.slice(4, 6);

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const link = "text-[15px] text-ink/75 transition-colors hover:text-ink";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-500 ${
        scrolled && !open ? "bg-paper/85 shadow-[0_1px_0_rgb(26_20_26/0.1)] backdrop-blur-md" : ""
      }`}
    >
      <div className="mx-auto grid h-20 max-w-[1400px] grid-cols-[1fr_auto_1fr] items-center px-5 sm:px-8 lg:px-12">
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-8">
            {left.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={link}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <span className="lg:hidden" />

        <Link href="/" aria-label="Alimentar Tech Solutions, home" onClick={() => setOpen(false)}>
          <Wordmark />
        </Link>

        <div className="flex items-center justify-end gap-8">
          <ul className="hidden gap-8 lg:flex">
            {right.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={link}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="hidden min-h-11 items-center rounded-full bg-ink px-5 text-[15px] font-medium text-paper transition-colors hover:bg-bronze lg:inline-flex"
          >
            Book a consultation
          </a>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full ring-1 ring-ink/20 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.75">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M5 9h14M5 15h14" />}
            </svg>
          </button>
        </div>
      </div>

      <div id="mobile-menu" hidden={!open} className="h-[calc(100svh-5rem)] overflow-y-auto bg-paper lg:hidden">
        <nav aria-label="Mobile" className="flex min-h-full flex-col px-5 pt-6 pb-10 sm:px-8">
          <ul className="border-t border-ink/15">
            {nav.map((item) => (
              <li key={item.href} className="border-b border-ink/15">
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="display block py-4 text-[2.75rem] hover:text-bronze"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-auto flex min-h-13 items-center justify-center rounded-full bg-ink text-[15px] font-medium text-paper"
          >
            Book a consultation
          </a>
        </nav>
      </div>
    </header>
  );
}

/** Thin vertical progress rail on the right edge (large screens only). */
export function ScrollRail() {
  const [p, setP] = useState(0);
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setP(max > 0 ? window.scrollY / max : 0);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return (
    <div
      aria-hidden
      className="fixed top-1/2 right-5 z-40 hidden h-56 w-1 -translate-y-1/2 mix-blend-difference xl:block"
    >
      <div className="absolute inset-0 rounded-full bg-paper/25" />
      <div className="absolute inset-x-0 top-0 rounded-full bg-paper" style={{ height: `${p * 100}%` }} />
    </div>
  );
}
