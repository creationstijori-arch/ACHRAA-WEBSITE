import type { Metadata } from "next";
import { SITE } from "@/lib/utils";
import type { Collection, Product } from "@/types";

const defaultOgImage = `${SITE.url}/images/campaign/hero-banarasi-palace-v2.jpg`;

const siteKeywords = [
  "buy designer sarees online in India",
  "premium silk sarees",
  "Banarasi sarees online",
  "bridal sarees",
  "wedding sarees",
  "traditional Indian sarees",
  "designer sarees for women",
  "Kanjivaram silk sarees",
  "luxury saree collections",
];

export function createMetadata({
  title,
  description,
  path = "/",
  image = defaultOgImage,
  keywords = [],
  includeSiteKeywords = true,
}: {
  title: string;
  description: string;
  path?: string;
  image?: string;
  keywords?: string[];
  /** Product and collection pages opt out so cotton pieces are never tagged with the house's silk keywords. */
  includeSiteKeywords?: boolean;
}): Metadata {
  const url = `${SITE.url}${path}`;
  const fullTitle = title.includes(SITE.name) ? title : `${title} | ${SITE.name}`;

  return {
    title: { absolute: fullTitle },
    description,
    keywords: [...(includeSiteKeywords ? siteKeywords : []), ...keywords],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE.name,
      locale: SITE.locale,
      type: "website",
      images: [{ url: image, width: 1200, height: 1600, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}

export function productMetadata(product: Product): Metadata {
  return createMetadata({
    title: product.name,
    description: product.shortDescription,
    path: `/products/${product.slug}`,
    image: `${SITE.url}${product.images[0]}`,
    keywords: [
      product.fabric,
      ...(product.material ? [product.material] : []),
      ...product.occasion,
      ...product.tags,
    ],
    includeSiteKeywords: false,
  });
}

export function collectionMetadata(collection: Collection): Metadata {
  return createMetadata({
    title: collection.name,
    description: collection.description,
    path: `/collections/${collection.slug}`,
    image: `${SITE.url}${collection.image}`,
    keywords: [collection.name, "luxury saree collection"],
    includeSiteKeywords: false,
  });
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
    logo: `${SITE.url}/images/campaign/hero-banarasi-palace-v2.jpg`,
    description: SITE.description,
    email: SITE.email,
    telephone: SITE.phone,
    address: {
      "@type": "PostalAddress",
      addressCountry: "IN",
      addressLocality: "Mumbai",
    },
    sameAs: [
      "https://www.instagram.com/achraa.pvt.ltd/",
      "https://www.pinterest.com/achraa",
      "https://www.facebook.com/achraa",
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.url,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE.url}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function productJsonLd(product: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images.map((src) => `${SITE.url}${src}`),
    sku: product.id,
    brand: {
      "@type": "Brand",
      name: SITE.name,
    },
    material: product.material ?? product.fabric,
    offers: {
      "@type": "Offer",
      url: `${SITE.url}/products/${product.slug}`,
      priceCurrency: "INR",
      price: product.price,
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE.url}${item.path}`,
    })),
  };
}
