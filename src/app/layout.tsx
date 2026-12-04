import type { Metadata, Viewport } from "next";
import { Geist, Libre_Caslon_Condensed } from "next/font/google";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"], display: "swap" });
const caslon = Libre_Caslon_Condensed({
  variable: "--font-caslon",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

// Draft metadata: final title/description to follow keyword research.
export const metadata: Metadata = {
  metadataBase: new URL("https://alimentartechsolutions.com"),
  title: {
    default: "Alimentar Tech Solutions | Oracle ERP Consulting",
    template: "%s | Alimentar Tech Solutions",
  },
  description:
    "Oracle ERP consulting, implementation and support, delivered by the experienced practitioners you work with directly.",
};

export const viewport: Viewport = {
  themeColor: "#f6f3ec",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geist.variable} ${caslon.variable} antialiased`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
