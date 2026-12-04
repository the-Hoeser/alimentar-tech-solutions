"use client";

import { useState } from "react";
import { layers } from "@/content/home";
import { Container, Pending, SectionLabel } from "./ui";

/** Solutions as an editorial index; each row opens to show what we do there. */
export function Solutions() {
  const [open, setOpen] = useState<string | null>(layers[0].id);

  return (
    <section id="solutions" className="pb-28 sm:pb-40">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_3fr] lg:gap-16">
          <SectionLabel className="lg:pt-3">Solutions</SectionLabel>
          <div>
            <h2 className="display text-[clamp(2.8rem,6.6vw,6.75rem)]">Every layer of your Oracle estate</h2>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-ash">
              Our core is Oracle ERP. Around it we bring the performance management, integration and cloud skills
              that make an Oracle estate work as one system.
            </p>
            <Pending className="mt-6">service and module list awaiting client confirmation</Pending>
          </div>
        </div>

        <ul className="mt-20 border-t border-ink/25">
          {layers.map((layer) => {
            const isOpen = open === layer.id;
            const panelId = `solution-${layer.id}`;
            return (
              <li key={layer.id} className="border-b border-ink/25">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : layer.id)}
                    className="group grid w-full grid-cols-[1fr_auto] items-center gap-6 py-7 text-left sm:grid-cols-[1fr_auto_auto] sm:py-9"
                  >
                    <span className="display text-[clamp(2.4rem,5.6vw,5.5rem)] transition-colors group-hover:text-bronze">
                      {layer.name}
                    </span>
                    <span className="hidden font-serif text-xl text-ash italic sm:block">{layer.products}</span>
                    <span
                      aria-hidden
                      className={`relative flex size-12 shrink-0 items-center justify-center rounded-full ring-1 transition-colors duration-300 ${
                        isOpen ? "bg-ink text-paper ring-ink" : "ring-ink/30 group-hover:ring-ink"
                      }`}
                    >
                      <span className="absolute h-px w-4 bg-current" />
                      <span
                        className={`absolute h-4 w-px bg-current transition-transform duration-300 ${isOpen ? "scale-y-0" : ""}`}
                      />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-label={layer.name}
                  className={`grid transition-[grid-template-rows] duration-500 ease-out-expo ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden" inert={!isOpen}>
                    <div className="grid gap-8 pb-12 lg:grid-cols-[1fr_3fr] lg:gap-16">
                      <p className="font-serif text-lg text-ash italic sm:hidden">{layer.products}</p>
                      <span className="hidden lg:block" />
                      <div className="grid gap-8 md:grid-cols-2 md:gap-16">
                        <p className="text-xl leading-relaxed">{layer.summary}</p>
                        <ul className="border-t border-ink/15">
                          {layer.capabilities.map((c) => (
                            <li key={c} className="flex items-center gap-4 border-b border-ink/15 py-3 text-[17px]">
                              <span aria-hidden className="size-1.5 shrink-0 bg-bronze" />
                              {c}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
