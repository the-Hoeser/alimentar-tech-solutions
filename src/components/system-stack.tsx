"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import type { Layer } from "@/content/home";

/**
 * Illustration: an Oracle estate drawn as four stacked planes in 3D
 * (CSS transforms only), with data pulses travelling between layers.
 *
 * - `interactive`: the rig tilts gently toward the pointer.
 * - `active`: lifts one layer and dims the rest.
 * Reduced motion: no assembly, no pulses, no tilt.
 */

// Module blocks per plane, as [x, y, w, h] in % of the plane. The first is the lit "key" module.
const modules: [number, number, number, number][][] = [
  [
    [10, 12, 30, 22],
    [46, 12, 20, 22],
    [72, 12, 18, 22],
    [10, 40, 18, 18],
    [34, 40, 32, 18],
    [72, 40, 18, 18],
  ],
  [
    [56, 14, 34, 30],
    [10, 14, 40, 14],
    [10, 32, 40, 12],
    [10, 50, 80, 10],
  ],
  [
    [42, 30, 16, 16],
    [12, 12, 14, 14],
    [74, 12, 14, 14],
    [12, 48, 14, 14],
    [74, 48, 14, 14],
  ],
  [
    [12, 12, 76, 16],
    [12, 34, 36, 26],
    [52, 34, 36, 26],
  ],
];

// Where vertical links sit between consecutive layers (in % of the plane).
const linkPoints: [number, number][] = [
  [26, 24],
  [56, 52],
  [80, 30],
];

export function SystemStack({
  layers,
  active,
  interactive = false,
  plane = 320,
  gap = 100,
  className = "",
}: {
  layers: Layer[];
  active?: string;
  interactive?: boolean;
  plane?: number;
  gap?: number;
  className?: string;
}) {
  const rigRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!interactive) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const rig = rigRef.current;
    if (!rig) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const x = e.clientX / window.innerWidth - 0.5;
        const y = e.clientY / window.innerHeight - 0.5;
        rig.style.setProperty("--tilt-z", `${x * 10}deg`);
        rig.style.setProperty("--tilt-x", `${-y * 8}deg`);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, [interactive]);

  const count = layers.length;
  const zOf = (i: number) => (count - 1 - i) * gap; // top layer (index 0) sits highest

  return (
    <div
      aria-hidden
      className={`stack-scene flex items-center justify-center ${className}`}
      style={{ "--plane": `${plane}px`, "--gap": `${gap}px` } as CSSProperties}
    >
      <div ref={rigRef} className="stack-rig">
        {layers.map((layer, i) => {
          const state = active ? (active === layer.id ? "active" : "dim") : "idle";
          const lit = state === "active" || (state === "idle" && i === 0);
          return (
            <div
              key={layer.id}
              className="stack-plane"
              data-state={state}
              style={{ "--z": `${zOf(i)}px`, "--delay": `${0.5 + (count - 1 - i) * 0.15}s` } as CSSProperties}
            >
              {(modules[i % modules.length] ?? []).map(([x, y, w, h], m) => (
                <span
                  key={m}
                  className="stack-module"
                  data-key={m === 0 && lit}
                  style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` }}
                />
              ))}
              <div className="absolute right-[8%] bottom-[7%] left-[10%] text-paper">
                <p className="font-serif text-[26px] leading-none font-medium uppercase">{layer.name}</p>
                <p className="mt-1.5 font-serif text-[14px] text-sand italic">{layer.products}</p>
              </div>
            </div>
          );
        })}

        {layers.slice(1).map((_, i) =>
          linkPoints.map(([x, y], p) => (
            <span
              key={`${i}-${p}`}
              className="stack-link"
              style={
                {
                  left: `${x}%`,
                  top: `${y}%`,
                  "--z": `${zOf(i + 1)}px`,
                  "--dur": `${1.8 + ((i + p) % 3) * 0.5}s`,
                  "--delay": `${-(i * 0.7 + p * 0.45)}s`,
                } as CSSProperties
              }
            />
          )),
        )}
      </div>
    </div>
  );
}
