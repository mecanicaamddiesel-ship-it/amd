import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/lib/site";
export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title: "A.M.D Diesel | Mecânica Diesel Móvel em Curitiba e Região",
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "pt_BR", url: site.siteUrl, siteName: site.name, title: "A.M.D Diesel | Mecânica Diesel Móvel em Curitiba e Região", description: site.description, images: [{ url: "/og-cover.svg", width: 1200, height: 630, alt: "A.M.D Diesel — Mecânica Diesel Móvel" }] },
  twitter: { card: "summary_large_image", title: "A.M.D Diesel | Mecânica Diesel Móvel", description: site.description, images: ["/og-cover.svg"] },
  robots: { index: true, follow: true }
};
export const viewport: Viewport = { themeColor: "#080808", width: "device-width", initialScale: 1 };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = { "@context": "https://schema.org", "@type": "AutoRepair", name: site.name, description: site.description, telephone: site.phoneDisplay, url: site.siteUrl, areaServed: site.regions.map((name) => ({ "@type": "City", name, containedInPlace: { "@type": "AdministrativeArea", name: "Região Metropolitana de Curitiba, Paraná, Brasil" } })), serviceType: site.services.map((service) => service.title) };
  return <html lang="pt-BR"><body>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} /></body></html>;
}