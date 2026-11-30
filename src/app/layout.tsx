import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "./globals.css";
import { profile } from "@/data/content";

const description = `${profile.title} in ${profile.location}. Backend and full-stack development with NestJS, TypeORM, PostgreSQL and Auth0.`;

export const metadata: Metadata = {
  title: { default: `${profile.name} — ${profile.title}`, template: `%s | ${profile.name}` },
  description,
  authors: [{ name: profile.name }],
  keywords: ["Miloni Shah", "Software Engineer", "NestJS", "TypeORM", "PostgreSQL", "Auth0", "Ahmedabad"],
  ...(profile.siteUrl ? { metadataBase: new URL(profile.siteUrl), alternates: { canonical: "/" } } : {}),
  openGraph: { title: `${profile.name} — ${profile.title}`, description, type: "website", locale: "en_IN" },
  twitter: { card: "summary", title: `${profile.name} — ${profile.title}`, description },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#F5F1E9" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    email: `mailto:${profile.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Ahmedabad", addressRegion: "Gujarat", addressCountry: "IN" },
    sameAs: [profile.linkedin, profile.github],
  };
  return (
    <html lang="en">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-charcoal focus:px-4 focus:py-2 focus:text-ivory">
          Skip to content
        </a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
