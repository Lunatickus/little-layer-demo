import type { Metadata, Viewport } from "next";
import "@fontsource/bagel-fat-one/latin-400.css";
import "@fontsource-variable/figtree";
import "./globals.css";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `${site.name}, ${site.tagline.toLowerCase()} in ${site.city}`,
  description: site.hero.text,
  openGraph: {
    title: site.name,
    description: site.hero.text,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#1a110e",
};

// Local business data for Google (address, phone, hours).
const dayCodes = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  name: site.name,
  telephone: site.phone,
  email: site.email,
  address: site.address,
  openingHours: site.hours
    .map((h, i) => (h.open ? `${dayCodes[i]} ${h.open}-${h.close}` : null))
    .filter(Boolean),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
