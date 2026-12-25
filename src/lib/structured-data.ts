import { startingPrices } from "@/content/pricing";
import { site } from "@/content/site";
import type { Service } from "@/content/services";

const absoluteUrl = (path: string) => new URL(path, site.url).toString();
const organizationId = absoluteUrl("/#organizacija");
const serbia = { "@type": "Country", name: "Srbija" };

/** Podaci o firmi; namerno bez ocena, dok ne postoje proverljive ocene klijenata */
export function organizationSchema() {
  const hasAddress = site.address.street || site.address.city;
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: site.name,
    alternateName: [site.shortName, site.profileName],
    url: absoluteUrl("/"),
    // Google traži rastersku sliku od bar 112×112 px
    logo: absoluteUrl("/android-chrome-512.png"),
    description: site.description,
    areaServed: serbia,
    email: site.email,
    telephone: site.phone.href.replace("tel:", ""),
    ...(site.legalName && { legalName: site.legalName }),
    ...(site.taxId && { taxID: site.taxId }),
    ...(hasAddress && {
      address: {
        "@type": "PostalAddress",
        addressCountry: "RS",
        ...(site.address.street && { streetAddress: site.address.street }),
        ...(site.address.city && { addressLocality: site.address.city }),
      },
    }),
    sameAs: [site.googleProfile, ...site.social.map((s) => s.href)],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: absoluteUrl("/"),
    inLanguage: "sr-Latn",
    publisher: { "@id": organizationId },
  };
}

export function serviceSchema(service: Service, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.name,
    description: service.seo.description,
    url: absoluteUrl(path),
    areaServed: serbia,
    provider: { "@id": organizationId },
    ...(service.slug in startingPrices && {
      offers: {
        "@type": "Offer",
        priceSpecification: { "@type": "PriceSpecification", minPrice: startingPrices[service.slug], priceCurrency: "EUR" },
      },
    }),
  };
}

/** Putanja do stranice, od početne; poslednja stavka je sama stranica */
export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Početna", path: "/" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
