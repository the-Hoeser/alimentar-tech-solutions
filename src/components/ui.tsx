import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/** Set NEXT_PUBLIC_SHOW_DRAFT_MARKERS=false to hide pending-content markers. */
const SHOW_DRAFT_MARKERS = process.env.NODE_ENV !== "production" && process.env.NEXT_PUBLIC_SHOW_DRAFT_MARKERS !== "false";

export function Container({ className = "", ...props }: ComponentProps<"div">) {
  return <div className={`mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12 ${className}`} {...props} />;
}

/** Visible marker for content that is waiting on client confirmation. */
export function Pending({ children, className = "" }: { children: ReactNode; className?: string }) {
  if (!SHOW_DRAFT_MARKERS) return null;
  return (
    <p className={`inline-flex items-center gap-2 text-[13px] opacity-70 ${className}`}>
      <span aria-hidden className="size-2 bg-gold" />
      <span className="underline decoration-dotted underline-offset-4">Draft: {children}</span>
    </p>
  );
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline" | "solid-light" | "outline-light";
};

export function Button({ href, children, variant = "solid" }: ButtonProps) {
  const styles = {
    solid: "bg-ink text-paper hover:bg-bronze",
    outline: "text-ink ring-1 ring-ink/30 hover:ring-ink hover:bg-ink hover:text-paper",
    "solid-light": "bg-gold text-ink hover:bg-paper",
    "outline-light": "text-paper ring-1 ring-paper/30 hover:ring-paper",
  }[variant];
  return (
    <Link
      href={href}
      className={`inline-flex min-h-12 items-center justify-center rounded-full px-7 text-[15px] font-medium transition-[background-color,color,box-shadow] duration-300 ${styles}`}
    >
      {children}
    </Link>
  );
}

/** Small sans label that names a section, placed beside (not above) its content. */
export function SectionLabel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`text-sm font-medium ${className}`}>{children}</p>;
}
