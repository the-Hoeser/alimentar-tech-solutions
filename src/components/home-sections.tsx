import Image from "next/image";
import type { CSSProperties } from "react";
import {
  approach,
  caseStudyTemplate,
  contact,
  hero,
  insights,
  services,
  technologies,
  training,
} from "@/content/home";
import { HeroFigure } from "./hero-figure";
import { Button, Container, Pending, SectionLabel } from "./ui";

/* ------------------------------------------------------------------ Hero */

export function Hero() {
  const [first, ...rest] = hero.lines;
  return (
    <section className="pt-36 sm:pt-44">
      <Container className="text-center">
        <h1 className="display mx-auto text-[clamp(3.1rem,8.3vw,9.5rem)]">
          <span className="reveal-line">
            <span style={{ "--delay": "0.1s" } as CSSProperties}>
              <em>{first}</em>
            </span>
          </span>
          {rest.map((line, i) => (
            <span key={line} className="reveal-line">
              <span style={{ "--delay": `${0.22 + i * 0.12}s` } as CSSProperties}>{line}</span>
            </span>
          ))}
        </h1>
        <p className="mx-auto mt-9 max-w-2xl font-serif text-xl leading-snug text-ash italic sm:text-2xl">
          {hero.body}
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href={hero.primaryCta.href}>{hero.primaryCta.label}</Button>
          <Button href={hero.secondaryCta.href} variant="outline">
            {hero.secondaryCta.label}
          </Button>
        </div>
      </Container>
      <div className="mt-20 sm:mt-24">
        <HeroFigure />
      </div>
    </section>
  );
}

/* ----------------------------------------------------- Technology strip */

export function TechStrip() {
  const row = [...technologies, ...technologies];
  return (
    <section aria-labelledby="tech-heading" className="pt-24 pb-6">
      <Container className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="tech-heading" className="text-sm font-medium">
          Platforms we work with
        </h2>
        <Pending>list awaiting confirmation</Pending>
      </Container>
      <div className="marquee relative mt-8 overflow-hidden border-y border-ink/15 py-7 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <ul className="marquee-track flex w-max items-center">
          {row.map((tech, idx) => (
            <li
              key={`${tech.name}-${idx}`}
              aria-hidden={idx >= technologies.length}
              className="flex items-center gap-12 pr-12"
            >
              {tech.logo ? (
                <Image
                  src={tech.logo}
                  alt={tech.name}
                  width={160}
                  height={40}
                  unoptimized
                  className="h-9 w-auto opacity-80 grayscale"
                />
              ) : (
                <span className="display text-4xl whitespace-nowrap sm:text-5xl">{tech.name}</span>
              )}
              <span aria-hidden className="size-2.5 bg-gold" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- Approach */

export function Approach() {
  return (
    <section id="approach" className="py-28 sm:py-40">
      <Container className="grid gap-10 lg:grid-cols-[1fr_3fr] lg:gap-16">
        <SectionLabel className="lg:pt-3">Why Alimentar</SectionLabel>
        <div>
          <p className="font-serif text-[clamp(2rem,3.9vw,3.75rem)] leading-[1.06] font-medium text-balance">
            {approach.statement}
          </p>
          <dl className="mt-20 grid gap-x-12 sm:grid-cols-2">
            {approach.principles.map((p) => (
              <div key={p.title} className="border-t border-ink/20 pt-6 pb-10">
                <dt className="display text-4xl">{p.title}</dt>
                <dd className="mt-3 max-w-md text-lg leading-relaxed text-ash">{p.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}

/* --------------------------------------------------------------- Services */

export function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-ink py-28 text-paper sm:py-40">
      <div
        aria-hidden
        className="absolute top-0 left-1/2 h-[70%] w-[90%] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(142_89_21/0.35),transparent)]"
      />
      <Container className="relative">
        <div className="grid gap-10 lg:grid-cols-[1fr_3fr] lg:gap-16">
          <SectionLabel className="text-sand lg:pt-3">How an engagement runs</SectionLabel>
          <h2 className="display text-[clamp(2.8rem,6.6vw,6.75rem)]">
            From first conversation to long after <em>go-live</em>
          </h2>
        </div>

        <ol className="mt-24 grid gap-x-10 border-t border-sand/25 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <li key={s.title} className="border-b border-sand/25 pt-8 pb-10 sm:border-b-0">
              <span aria-hidden className="block font-serif text-[5.5rem] leading-none text-gold italic">
                {i + 1}
              </span>
              <h3 className="display mt-6 text-4xl">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </h3>
              <p className="mt-4 max-w-xs text-[17px] leading-relaxed text-paper/70">{s.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/* -------------------------------------------------------------- Proof */

export function Proof() {
  return (
    <section id="clients" className="py-28 sm:py-40">
      <Container className="grid gap-16 lg:grid-cols-2 lg:items-center lg:gap-24">
        <div>
          <SectionLabel>Client experience</SectionLabel>
          <h2 className="display mt-8 text-[clamp(2.8rem,6vw,6rem)]">Work we can show you</h2>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-ash">
            Case studies will appear here once clients have approved what we can share. We only name
            organisations, and publish results, with their permission.
          </p>
          <Pending className="mt-6">awaiting client relationship details and permissions</Pending>
        </div>

        {/* Sheets offset in depth: the published case study sits on top. */}
        <div className="relative pt-8 pr-8">
          <div aria-hidden className="absolute top-0 right-0 bottom-8 left-8 bg-linen" />
          <div aria-hidden className="absolute top-4 right-4 bottom-4 left-4 bg-sand/50" />
          <article
            aria-label="Case study template"
            className="relative bg-paper p-8 shadow-[0_40px_60px_-35px_rgb(26_20_26/0.5)] ring-1 ring-ink/10 sm:p-12"
          >
            <p className="font-serif text-xl text-bronze italic">Case study template</p>
            <dl className="mt-6 divide-y divide-ink/15">
              {caseStudyTemplate.map((row) => (
                <div key={row.label} className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr]">
                  <dt className="font-medium">{row.label}</dt>
                  <dd className="text-ash/75">{row.value}</dd>
                </div>
              ))}
            </dl>
          </article>
        </div>
      </Container>
    </section>
  );
}

/* --------------------------------------------------------------- Training */

export function Training() {
  return (
    <section id="training" className="bg-linen py-28 sm:py-40">
      <Container className="grid gap-14 lg:grid-cols-[1fr_1.25fr] lg:gap-24">
        <div>
          <SectionLabel>Training</SectionLabel>
          <h2 className="display mt-8 text-[clamp(2.8rem,6vw,6rem)]">
            Learn Oracle from people who <em>use it</em>
          </h2>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-ash">{training.body}</p>
          <div className="mt-10 flex flex-col items-start gap-6">
            <Button href="#contact">Ask about training</Button>
            <Pending>syllabus and delivery format awaiting confirmation</Pending>
          </div>
        </div>
        <ul className="self-end border-t border-ink/20">
          {training.programs.map((p) => (
            <li
              key={p.title}
              className="grid gap-1 border-b border-ink/20 py-6 sm:grid-cols-[1fr_1fr] sm:items-baseline sm:gap-8"
            >
              <h3 className="display text-3xl">{p.title}</h3>
              <p className="text-ash">{p.detail}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* --------------------------------------------------------------- Insights */

export function Insights() {
  return (
    <section id="insights" className="py-28 sm:py-40">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <SectionLabel>Insights</SectionLabel>
            <h2 className="display mt-8 text-[clamp(2.8rem,6vw,6rem)]">Articles and white papers</h2>
          </div>
          <Pending>sample titles, not published content</Pending>
        </div>
        <ul className="mt-16 border-t border-ink/20">
          {insights.map((item) => (
            <li key={item.title} className="border-b border-ink/20">
              <a
                href={item.href}
                className="group grid gap-2 py-8 sm:grid-cols-[12rem_1fr] sm:items-baseline sm:gap-8"
              >
                <span className="font-serif text-lg text-bronze italic">{item.type}</span>
                <span className="font-serif text-[clamp(1.6rem,2.8vw,2.5rem)] leading-tight font-medium text-balance decoration-1 underline-offset-[6px] group-hover:underline">
                  {item.title}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ----------------------------------------------------- Careers + contact */

export function Careers() {
  return (
    <section id="careers" className="pb-28 sm:pb-40">
      <Container>
        <div className="grid gap-10 bg-ink p-8 text-paper sm:p-14 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:p-20">
          <div>
            <SectionLabel className="text-sand">Careers</SectionLabel>
            <h2 className="display mt-8 text-[clamp(2.6rem,5vw,5rem)]">
              Join a small team doing serious Oracle work
            </h2>
          </div>
          <div>
            <p className="text-lg leading-relaxed text-paper/70">
              Open roles will be listed here. We’re interested in Oracle functional and technical specialists
              who care about doing the work well.
            </p>
            <div className="mt-8 flex flex-col items-start gap-6">
              <Button href="#contact" variant="outline-light">
                Get in touch
              </Button>
              <Pending>hiring status and openings awaiting confirmation</Pending>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="border-t border-ink/15 pt-28 pb-24 text-center sm:pt-40">
      <Container>
        <SectionLabel>Contact</SectionLabel>
        <h2 className="display mx-auto mt-8 max-w-[16ch] text-[clamp(3rem,8vw,8.5rem)]">{contact.heading}</h2>
        <p className="mx-auto mt-9 max-w-xl font-serif text-xl leading-snug text-ash italic sm:text-2xl">
          {contact.body}
        </p>
        <div className="mt-10">
          <Button href={contact.cta.href}>{contact.cta.label}</Button>
        </div>

        <dl className="mt-24 grid border-t border-ink/20 text-left sm:grid-cols-3">
          {contact.details.map((d) => (
            <div key={d.label} className="border-b border-ink/20 py-6 sm:border-b-0 sm:px-6 sm:first:pl-0">
              <dt className="text-sm text-ash">{d.label}</dt>
              <dd className="mt-2 font-serif text-2xl font-medium">{d.value}</dd>
            </div>
          ))}
        </dl>
        <Pending className="mt-6">official email and phone awaiting confirmation</Pending>
      </Container>
    </section>
  );
}
