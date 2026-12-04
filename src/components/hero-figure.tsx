"use client";

import { useEffect, useRef } from "react";
import { layers } from "@/content/home";
import { SystemStack } from "./system-stack";

/**
 * The wide illustration panel under the hero headline. It opens from an inset
 * frame to full bleed as it scrolls into view (driven by scroll, so it only
 * moves when the reader does). Static under reduced motion.
 */
export function HeroFigure() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--p", "1");
      return;
    }
    let frame = 0;
    const update = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.85)));
      el.style.setProperty("--p", p.toFixed(3));
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <figure>
      <div
        ref={ref}
        className="relative h-[72svh] min-h-[480px] overflow-hidden bg-ink [--inset:4%] sm:[--inset:7%] lg:h-[92svh]"
        style={{
          clipPath: "inset(0 calc((1 - var(--p, 0)) * var(--inset)) round calc((1 - var(--p, 0)) * 28px))",
        }}
      >
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(45%_55%_at_50%_55%,rgb(198_160_95/0.30),transparent_75%)]"
        />
        <div
          aria-hidden
          className="absolute inset-0 opacity-40 [background:linear-gradient(rgb(213_192_155/0.08)_1px,transparent_1px)_0_0/64px_64px,linear-gradient(90deg,rgb(213_192_155/0.08)_1px,transparent_1px)_0_0/64px_64px]"
        />
        <SystemStack
          layers={layers}
          interactive
          plane={320}
          gap={112}
          className="absolute inset-0 translate-y-[13%] scale-[0.6] sm:scale-80 lg:scale-100"
        />
      </div>
      <figcaption className="mx-auto mt-5 flex max-w-[1400px] flex-col gap-1 px-5 font-serif text-lg text-ash italic sm:flex-row sm:justify-between sm:px-8 lg:px-12">
        <span>The four layers of an Oracle estate, from platform to applications.</span>
        <span>We work across all four.</span>
      </figcaption>
    </figure>
  );
}
