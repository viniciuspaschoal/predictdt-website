import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/hero/Hero";
import { DigitalTwinIntro } from "@/components/digital-twin/DigitalTwinIntro";
import { PredictEdgeSection } from "@/components/predict-edge/PredictEdgeSection";
import { MonitoringSection } from "@/components/sections/MonitoringSection";
import { AlertsSection } from "@/components/sections/AlertsSection";
import { SimulationSection } from "@/components/sections/SimulationSection";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/layout/Footer";
import { organizationJsonLd, serializeJsonLd, siteConfig, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: siteConfig.title },
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteUrl,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.socialImage,
        width: 1200,
        height: 630,
        alt: "PredictDT — inteligência industrial e Digital Twin",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.socialImage],
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(organizationJsonLd) }}
      />
      <Header />
      <main>
        <Hero />
        <DigitalTwinIntro />
        <PredictEdgeSection />
        <div className="light-chapter">
          <MonitoringSection />
          <AlertsSection />
          <SimulationSection />
        </div>
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
