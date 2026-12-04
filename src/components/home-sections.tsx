import {
  approach,
  contact,
  hero,
  insights,
  services,
  training,
} from "@/content/home";
import { Button, Container, Pending, SectionLabel } from "./ui";

/* ------------------------------------------------------------------ Hero */

export function Hero() {
  return (
    <section className="pt-32 pb-16 sm:pt-40 sm:pb-24">
      <Container>
        <div className="grid items-end gap-10 lg:grid-cols-[1.45fr_0.75fr] lg:gap-16">
          <div>
            <p className="mb-7 text-xs font-semibold tracking-[0.2em] text-bronze uppercase">
              Oracle ERP & enterprise technology
            </p>
            <h1 className="display max-w-[12ch] text-[clamp(3.5rem,7.2vw,7.8rem)]">
              Oracle expertise. <em>People who stay close.</em>
            </h1>
          </div>
          <div className="max-w-xl pb-2 lg:pb-4">
            <p className="font-serif text-xl leading-snug text-ash sm:text-2xl">{hero.body}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={hero.primaryCta.href}>{hero.primaryCta.label}</Button>
              <Button href={hero.secondaryCta.href} variant="outline">Explore capabilities</Button>
            </div>
          </div>
        </div>
        <div className="mt-16 grid gap-px overflow-hidden border border-ink/15 bg-ink/15 sm:grid-cols-2 lg:grid-cols-4">
          {["Oracle ERP", "EPM & Analytics", "Integration", "Cloud & Development"].map((item) => (
            <a key={item} href="#solutions" className="group flex min-h-24 items-center justify-between bg-paper px-5 py-6 transition-colors hover:bg-linen sm:px-7">
              <span className="font-medium">{item}</span>
              <span aria-hidden className="text-xl text-bronze transition-transform group-hover:translate-x-1">↗</span>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ----------------------------------------------------- Technology strip */

/* ----------------------------------------------------- Technology strip */

export function TechStrip() {
  return (
    <section aria-labelledby="tech-heading" className="border-y border-ink/15 py-8">
      <Container className="grid gap-5 lg:grid-cols-[1fr_3fr] lg:items-center lg:gap-16">
        <h2 id="tech-heading" className="text-xs font-semibold tracking-[0.16em] text-ash uppercase">Technology focus</h2>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          {["Oracle Fusion Cloud", "Oracle E-Business Suite", "Oracle EPM", "Oracle Integration Cloud", "OCI", "Oracle APEX"].map((name) => (
            <span key={name} className="font-serif text-lg text-ink/75">{name}</span>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* --------------------------------------------------------------- Approach */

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
    <section id="clients" className="py-24 sm:py-32">
      <Container className="grid gap-10 border-y border-ink/20 py-12 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-20 lg:py-16">
        <div>
          <SectionLabel>Client experience</SectionLabel>
          <h2 className="display mt-6 text-[clamp(2.7rem,5.5vw,5.5rem)]">Experience that respects the work.</h2>
        </div>
        <div>
          <p className="max-w-2xl text-lg leading-relaxed text-ash">
            We take care with the organisations and projects we discuss publicly. Client names, logos and project outcomes belong here only when the relationship and permission to share have been confirmed.
          </p>
          <a href="#contact" className="mt-7 inline-flex min-h-11 items-center gap-3 border-b border-ink pb-1 text-sm font-semibold hover:text-bronze">
            Discuss your requirements <span aria-hidden>↗</span>
          </a>
        </div>
      </Container>
    </section>
  );
}

/* --------------------------------------------------------------- Training */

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
    <section id="insights" className="py-24 sm:py-32">
      <Container className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-end lg:gap-20">
        <div>
          <SectionLabel>Insights</SectionLabel>
          <h2 className="display mt-6 text-[clamp(2.7rem,5.5vw,5.5rem)]">Ideas for better-run systems.</h2>
        </div>
        <p className="max-w-2xl text-lg leading-relaxed text-ash">
          Practical perspectives on Oracle applications, integration and enterprise technology will appear here as articles are ready to publish.
        </p>
      </Container>
    </section>
  );
}

/* ----------------------------------------------------- Careers + contact */

/* ----------------------------------------------------- Careers + contact */

export function Careers() {
  return (
    <section id="careers" className="pb-24 sm:pb-32">
      <Container>
        <div className="grid gap-8 bg-ink p-8 text-paper sm:p-12 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:p-16">
          <div>
            <SectionLabel className="text-sand">Careers</SectionLabel>
            <h2 className="display mt-6 text-[clamp(2.6rem,5vw,5rem)]">Good work starts with good people.</h2>
          </div>
          <div>
            <p className="text-lg leading-relaxed text-paper/75">
              Interested in Oracle functional or technical work with Alimentar? Get in touch to introduce yourself.
            </p>
            <div className="mt-7"><Button href="#contact" variant="outline-light">Make an introduction</Button></div>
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
          <Button href="#contact">{contact.cta.label}</Button>
        </div>

        <p className="mt-12 border-t border-ink/20 pt-6 text-sm text-ash">
          Contact details and enquiry handling will be confirmed before launch.
        </p>
      </Container>
    </section>
  );
}
