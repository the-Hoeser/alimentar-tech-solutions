import Link from "next/link";
import { layers, nav } from "@/content/home";
import { Wordmark } from "./site-header";
import { Container } from "./ui";

/** Cached at build time; the year only needs to be current per deploy. */
async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await currentYear();
  return (
    <footer className="overflow-hidden bg-ink text-paper">
      <Container className="grid gap-12 pt-20 pb-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <Wordmark tone="paper" />
          <p className="mt-6 max-w-xs font-serif text-lg leading-snug text-sand italic">
            Oracle ERP consulting, implementation, support and training for enterprises in the USA and Southeast
            Asia.
          </p>
        </div>
        <FooterList title="Solutions" links={layers.map((l) => ({ label: l.name, href: "#solutions" }))} />
        <FooterList title="Company" links={nav.slice(1).map((n) => ({ label: n.label, href: n.href }))} />
        <FooterList title="Get in touch" links={[{ label: "Book a consultation", href: "#contact" }, { label: "Careers", href: "#careers" }]} />
      </Container>

      <p
        aria-hidden
        className="display pointer-events-none -mb-[0.12em] text-center text-[16vw] leading-[0.8] whitespace-nowrap text-sand/15 select-none"
      >
        Alimentar
      </p>

      <Container className="flex flex-col gap-2 border-t border-sand/15 py-6 text-sm text-paper/50 sm:flex-row sm:justify-between">
        <p>© {year} Alimentar Tech Solutions</p>
        <p>Oracle is a registered trademark of Oracle and/or its affiliates.</p>
      </Container>
    </footer>
  );
}

function FooterList({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="text-sm text-sand">{title}</h2>
      <ul className="mt-5 space-y-3">
        {links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} className="text-paper/85 transition-colors hover:text-gold">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
