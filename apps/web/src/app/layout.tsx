import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { FloatingActions } from "@/components/layout/floating-actions";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { siteConfig } from "@/data/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "V Cure Hospitals | Premium Healthcare in Ahmedabad",
    template: "%s | V Cure Hospitals",
  },
  description: siteConfig.description,
  keywords: [
    "V Cure Hospitals",
    "Diabetologist Ahmedabad",
    "Metabolic Physician",
    "General Medicine Ambawadi",
    "Diabetes Care Ahmedabad",
    "Preventive Healthcare",
  ],
  openGraph: {
    title: "V Cure Hospitals",
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: "V Cure Hospitals",
    type: "website",
  },
  alternates: {
    canonical: siteConfig.url,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <FloatingActions />
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "MedicalClinic",
              name: siteConfig.name,
              description: siteConfig.description,
              address: siteConfig.address,
              telephone: siteConfig.phones,
              url: siteConfig.url,
              medicalSpecialty: [
                "Diabetes Care",
                "General Medicine",
                "Cardiology Consultation",
                "Gastroenterology",
                "Preventive Healthcare",
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
