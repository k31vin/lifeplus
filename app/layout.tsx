import type { Metadata } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import { Accredited } from "@/components/ui";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { company } from "@/lib/content/site";
import "./globals.css";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${company.legalName} · Health and safety partners`,
    template: `%s · ${company.legalName}`,
  },
  description: company.summary,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: company.legalName,
  email: company.email,
  telephone: company.phoneTel,
  foundingDate: String(company.established),
  address: {
    "@type": "PostalAddress",
    streetAddress: "Intrade, Africa Place, Block B, Kauria Close, off Muthangari Road",
    addressLocality: "Nairobi",
    addressCountry: "KE",
    postOfficeBoxNumber: "18172-00100",
  },
  openingHours: "Mo-Fr 08:00-17:00",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${sourceSans.variable} ${fraunces.variable} h-full`}
    >
      <body className="flex min-h-full flex-col">
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        <SiteHeader />
        <main id="content" className="flex-1">
          {children}
        </main>
        <Accredited />
        <SiteFooter />
        <WhatsAppButton />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
