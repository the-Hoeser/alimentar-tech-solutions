import {
  Approach,
  Careers,
  Contact,
  Hero,
  Insights,
  Proof,
  Services,
  TechStrip,
  Training,
} from "@/components/home-sections";
import { SiteFooter } from "@/components/site-footer";
import { ScrollRail, SiteHeader } from "@/components/site-header";
import { Solutions } from "@/components/solutions";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <SiteHeader />
      <ScrollRail />
      <main id="main">
        <Hero />
        <TechStrip />
        <Solutions />
        <Services />
        <Approach />
        <Proof />
        <Training />
        <Insights />
        <Careers />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
