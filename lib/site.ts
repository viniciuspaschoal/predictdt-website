import { contactEmail, whatsappNumber } from "@/lib/contact";

function resolveSiteUrl() {
  const configuredUrl = process.env.SITE_URL?.trim();
  const vercelProductionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  const value = configuredUrl || vercelProductionUrl;

  if (!value) return new URL("http://localhost:3000");

  return new URL(value.startsWith("http://") || value.startsWith("https://") ? value : `https://${value}`);
}

export const siteUrl = resolveSiteUrl();

export const siteConfig = {
  name: "PredictDT",
  title: "PredictDT — Inteligência industrial e Digital Twin",
  description:
    "Aquisição de dados, monitoramento, alertas e simulação com Digital Twin para entender ativos industriais e apoiar decisões de manutenção.",
  locale: "pt_BR",
  language: "pt-BR",
  socialImage: "/assets/predictdt-social.png",
} as const;

export const googleSiteVerification = process.env.GOOGLE_SITE_VERIFICATION?.trim() || undefined;

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": new URL("/#organization", siteUrl).toString(),
  name: siteConfig.name,
  url: siteUrl.toString(),
  logo: new URL("/assets/logo.png", siteUrl).toString(),
  description: siteConfig.description,
  email: contactEmail,
  telephone: `+${whatsappNumber}`,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "commercial",
    email: contactEmail,
    telephone: `+${whatsappNumber}`,
  },
};

export function serializeJsonLd(value: object) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
