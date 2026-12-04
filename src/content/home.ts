/**
 * Homepage content.
 *
 * Everything here is DRAFT copy written from the project brief. Nothing is
 * client-approved yet. Items marked `pending` depend on facts the client
 * still has to confirm (services, modules, relationships, contact details)
 * and render with a visible marker on the page.
 *
 * Stand-in for Sanity content until the CMS is set up.
 */

export const nav = [
  { label: "Solutions", href: "#solutions" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#approach" },
  { label: "Training", href: "#training" },
  { label: "Insights", href: "#insights" },
  { label: "Careers", href: "#careers" },
  { label: "Contact", href: "#contact" },
] as const;

export const hero = {
  lines: ["Oracle expertise.", "People who stay close."],
  body: "Implementation, integration and support across Oracle Fusion, EPM and Oracle Cloud, delivered through a direct working relationship with your team.",
  primaryCta: { label: "Book a consultation", href: "#contact" },
  secondaryCta: { label: "See what we do", href: "#solutions" },
};

/**
 * The four layers of an Oracle estate, top (applications) to bottom (platform).
 * Drives both the hero stack and the solutions section.
 */
export type Layer = {
  id: string;
  name: string;
  products: string;
  summary: string;
  capabilities: string[];
};

export const layers: Layer[] = [
  {
    id: "erp",
    name: "Oracle ERP",
    products: "Fusion Cloud ERP, E-Business Suite",
    summary:
      "The finance and operations processes your business runs on, implemented and configured around how you work.",
    capabilities: [
      "New implementations and rollouts",
      "Configuration and customisation",
      "Enhancements and upgrades",
      "Support after go-live",
    ],
  },
  {
    id: "epm",
    name: "EPM & Analytics",
    products: "Oracle EPM Cloud",
    summary:
      "Planning, performance management and reporting that give finance teams one clear view of the numbers.",
    capabilities: ["Planning and budgeting", "Financial and operational reporting", "Dashboards and analytics"],
  },
  {
    id: "integration",
    name: "Integration",
    products: "Oracle Integration Cloud",
    summary: "Oracle connected to the rest of your systems, so data moves reliably between them.",
    capabilities: ["Oracle-to-third-party integrations", "Custom integrations and APIs", "Reporting and data extracts"],
  },
  {
    id: "cloud",
    name: "Cloud & Development",
    products: "OCI, Oracle APEX",
    summary: "The infrastructure underneath, and custom applications that extend what Oracle can do for you.",
    capabilities: ["Oracle Cloud Infrastructure environments", "Oracle APEX applications", "Extensions and custom development"],
  },
];

/**
 * Technology logo strip.
 *
 * Set `logo` to a file in /public/logos/technologies/ (SVG preferred) once the
 * client has the right to display that brand's logo. Oracle and Microsoft
 * restrict logo use to licensees/partners, so until then a styled name shows.
 * Never pull logos from the brands' own websites.
 */
export type Technology = { name: string; logo?: string };

export const technologies: Technology[] = [
  { name: "Oracle Fusion Cloud ERP" },
  { name: "Oracle E-Business Suite" },
  { name: "Oracle EPM Cloud" },
  { name: "Oracle Integration Cloud" },
  { name: "Oracle Cloud Infrastructure" },
  { name: "Oracle APEX" },
  { name: "Oracle PPM" },
  { name: "Microsoft" },
];

/** A real sequence, so it is numbered. */
export const services = [
  {
    title: "Consult",
    body: "Understand your processes and goals, and shape the right Oracle approach before any build starts.",
  },
  {
    title: "Implement",
    body: "Configure, test and deploy Oracle applications to a plan built around your business.",
  },
  {
    title: "Extend",
    body: "Customise standard functionality and integrate Oracle with the systems around it.",
  },
  {
    title: "Support",
    body: "Keep everything running after go-live, and improve it as your needs change.",
  },
];

export const approach = {
  statement:
    "We’re deliberately small. The experienced people who scope your project stay on it until it’s delivered, so you get specialist Oracle knowledge without the distance of a large consultancy.",
  principles: [
    {
      title: "Direct access",
      body: "You work with senior Oracle practitioners directly, without layers of account management in between.",
    },
    {
      title: "Real attention",
      body: "A focused client list means your project gets the time it needs, not whatever is left over.",
    },
    {
      title: "Quality first",
      body: "We take on work we can do well, and we see it through.",
    },
    {
      title: "Side by side",
      body: "We work alongside your team and leave them more confident with their own systems.",
    },
  ],
};

export const caseStudyTemplate = [
  { label: "Industry", value: "To be confirmed" },
  { label: "Challenge", value: "To be confirmed" },
  { label: "What we delivered", value: "To be confirmed" },
  { label: "Outcome", value: "Published only with client approval" },
];

export const training = {
  body: "Practical Oracle training for professionals, teams and institutions, taught by people who use these systems every day.",
  programs: [
    { title: "Functional modules", detail: "Oracle ERP modules, from setup to day-to-day use" },
    { title: "Technical", detail: "OIC, OCI, APEX and related tools" },
    { title: "Oracle PPM", detail: "Project portfolio management" },
    { title: "Crash courses", detail: "Short, focused sessions on one topic" },
    { title: "Colleges and institutions", detail: "Programmes for students and academic partners" },
  ],
};

export const insights = [
  { type: "Article", title: "What to plan before an Oracle Fusion ERP implementation", href: "#insights" },
  { type: "Article", title: "Connecting Oracle Fusion to the rest of your stack with OIC", href: "#insights" },
  { type: "White paper", title: "Building internal tools quickly with Oracle APEX", href: "#insights" },
];

export const contact = {
  heading: "Tell us what you’re running, and what needs to change.",
  body: "We’ll come back to you to arrange a consultation with someone who has done this work before.",
  /** Official email and phone still to be confirmed by the client. */
  details: [
    { label: "Email", value: "To be confirmed" },
    { label: "Phone", value: "To be confirmed" },
    { label: "Where we work", value: "USA and Southeast Asia" },
  ],
  cta: { label: "Book a consultation", href: "#contact" },
};
