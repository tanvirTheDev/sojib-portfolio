import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Cursor } from "@/components/motion/Cursor";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const SITE_URL = "https://sojibmiha.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "MD Sojib Miha — UI/UX Designer",
    template: "%s — MD Sojib Miha",
  },
  description:
    "I design digital products that look better, work smarter and convert better. UI/UX for web, SaaS dashboards and mobile apps.",
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "MD Sojib Miha — UI/UX Designer",
    description:
      "I design digital products that look better, work smarter and convert better.",
    siteName: "MD Sojib Miha",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${outfit.variable} antialiased`}>
      <body className="bg-surface text-ink">
        <SmoothScroll>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-200 focus:rounded-chip focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
          >
            Skip to content
          </a>
          {children}
        </SmoothScroll>
        <Cursor />
      </body>
    </html>
  );
}
