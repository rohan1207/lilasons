import { BRAND } from "@/lib/brand";
import { PROJECTS } from "@/lib/projects";

export const SITE_URL = "https://www.lilasonsrrrealty.com";
export const SITE_NAME = "Lilasons RR Realty Developers";
export const OG_IMAGE = "/og-share.jpg";

export const absUrl = (path = "/") =>
  path.startsWith("http") ? path : `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

/** Chhatrapati Sambhaji Nagar is still searched heavily as "Aurangabad". */
export const CITY_ALIASES = [
  "Chhatrapati Sambhaji Nagar",
  "Chhatrapati Sambhajinagar",
  "Sambhaji Nagar",
  "Aurangabad",
  "CSN",
];

export const CORE_KEYWORDS = [
  "Lilasons RR Realty Developers",
  "Lilasons RR Realty",
  "Lilasons Group",
  "Lilasons developers",
  "real estate developers in Chhatrapati Sambhaji Nagar",
  "builders in Chhatrapati Sambhaji Nagar",
  "best builders in Aurangabad",
  "top real estate developers Aurangabad",
  "trusted builders Chhatrapati Sambhajinagar",
  "RERA registered projects Chhatrapati Sambhaji Nagar",
  "new projects in Chhatrapati Sambhaji Nagar",
  "flats for sale in Chhatrapati Sambhaji Nagar",
  "flats in Aurangabad",
  "2 BHK flats Aurangabad",
  "3 BHK flats Chhatrapati Sambhaji Nagar",
  "row houses in Aurangabad",
  "NA plots in Chhatrapati Sambhaji Nagar",
  "commercial property Chhatrapati Sambhaji Nagar",
  "office space for sale Aurangabad",
  "property in Paithan Road Aurangabad",
  "flats in Golwadi",
  "real estate Marathwada",
];

/** Per-project search copy, keyed by slug. */
export const PROJECT_SEO = {
  "amrut-sai-gold-star": {
    title: "Amrut Sai Gold Star: 1–4 BHK Flats, Golwadi",
    description:
      "RERA P51500020039. 150 1–4 BHK flats across 9 towers in Golwadi, Paithan Road, Chhatrapati Sambhaji Nagar (Aurangabad). Nearing possession. Book a site visit.",
    keywords: [
      "Amrut Sai Gold Star",
      "Amrut Sai Gold Star Golwadi",
      "flats in Golwadi",
      "flats on Paithan Road Aurangabad",
      "1 BHK flats Chhatrapati Sambhaji Nagar",
      "2 BHK flats Paithan Road",
      "3 BHK flats Aurangabad",
      "4 BHK flats Chhatrapati Sambhaji Nagar",
      "nearing possession flats Aurangabad",
      "P51500020039",
    ],
  },
  "asgs-ph-ii-row-house": {
    title: "Amrut Sai Gold Star PH-II: 4 BHK Row Houses",
    description:
      "32 exclusive 4 BHK row houses (~2300 sq. ft.) in Golwadi, Paithan Road, Chhatrapati Sambhaji Nagar (Aurangabad). RERA P51500050887. Road & internal facing.",
    keywords: [
      "Amrut Sai Gold Star PH-II row house",
      "row houses in Aurangabad",
      "row house in Golwadi",
      "4 BHK row house Chhatrapati Sambhaji Nagar",
      "row houses on Paithan Road",
      "independent house Aurangabad",
      "P51500050887",
    ],
  },
  "amrut-sai-plaza-ph-ii": {
    title: "Amrut Sai Plaza PH-II: Flats near Railway Station",
    description:
      "2, 3, 4 BHK & duplex flats a short walk from Aurangabad Railway Station. 304 homes, 9 towers, 3.85 acres, tennis & basketball courts. RERA P51500011307.",
    keywords: [
      "Amrut Sai Plaza PH-II",
      "Amrut Sai Plaza",
      "flats near railway station Aurangabad",
      "flats in MIDC Chhatrapati Sambhaji Nagar",
      "duplex flats Aurangabad",
      "2 BHK flats near railway station",
      "3 BHK flats Station Road Aurangabad",
      "P51500011307",
    ],
  },
  "amrut-sai-solitaire": {
    title: "Amrut Sai Solitaire: Shops & Offices, Station Road",
    description:
      "Completed commercial building with 57 double-height shops & offices on Railway Station Road, central Chhatrapati Sambhaji Nagar (Aurangabad). Basement parking.",
    keywords: [
      "Amrut Sai Solitaire",
      "shops for sale Station Road Aurangabad",
      "office space Railway Station Road",
      "commercial shops Chhatrapati Sambhaji Nagar",
      "office near Goldie Cinema",
    ],
  },
  "golden-heights": {
    title: "Golden Heights: Luxury 3 & 4 BHK Flats, Itkheda",
    description:
      "Luxury 3 & 4 BHK flats plus shops & offices in Itkheda, Chhatrapati Sambhaji Nagar (Aurangabad). High-speed lifts, turf, open gym & multi-purpose terrace.",
    keywords: [
      "Golden Heights Aurangabad",
      "Golden Heights Itkheda",
      "luxury flats in Aurangabad",
      "3 BHK flats Itkheda",
      "4 BHK flats Chhatrapati Sambhaji Nagar",
      "flats near Paithan Road",
      "shops in Itkheda",
    ],
  },
  "lilasons-golden-estate": {
    title: "Lilasons Golden Estate: NA Plots in Patoda",
    description:
      "Gated premium N.A. plots in Patoda, Chhatrapati Sambhaji Nagar (Aurangabad). Build a home or weekend retreat, or invest, with modern infrastructure & amenities.",
    keywords: [
      "Lilasons Golden Estate",
      "NA plots in Aurangabad",
      "plots in Patoda",
      "gated plots Chhatrapati Sambhaji Nagar",
      "residential plots for sale Aurangabad",
      "farm plots near Aurangabad",
      "plot investment Chhatrapati Sambhaji Nagar",
    ],
  },
  "imperium-landmark": {
    title: "The Crown of Chhatrapati Sambhaji Nagar | Offices on Jalna Road",
    absoluteTitle: true,
    description:
      "Upcoming G+9 commercial landmark on Jalna Road, 500 m from the airport. 103 boutique offices, premium showrooms & The Crowne Club rooftop. Enquire now.",
    keywords: [
      "The Crown of Chhatrapati Sambhaji Nagar",
      "office space Jalna Road",
      "office space for sale Aurangabad",
      "showroom for sale Jalna Road",
      "commercial property near Aurangabad airport",
      "commercial project Mukundwadi",
      "boutique offices Chhatrapati Sambhaji Nagar",
      "Grade A office Aurangabad",
      "upcoming commercial project Aurangabad",
    ],
  },
};

/**
 * Standard metadata for a page: canonical, OG and Twitter all agree.
 * `title` is the page part only — the root template appends the brand.
 */
export function pageMeta({ title, description, path = "/", keywords = [], image, type = "website", absoluteTitle }) {
  const img = image || OG_IMAGE;
  const fullTitle = absoluteTitle || `${title} | Lilasons RR Realty`;
  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    keywords: [...new Set([...keywords, ...CORE_KEYWORDS])],
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: "en_IN",
      url: path,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      images: [
        image
          ? { url: img, alt: title || SITE_NAME }
          : { url: img, width: 1200, height: 630, alt: title || SITE_NAME },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [img],
    },
  };
}

/* ───────────────────────── JSON-LD ───────────────────────── */

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const e164 = (p) => `+91${String(p).replace(/\D/g, "").slice(-10)}`;

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: `${BRAND.address.line1}, ${BRAND.address.line2}`,
  addressLocality: BRAND.address.city,
  addressRegion: BRAND.address.state,
  postalCode: BRAND.address.pin,
  addressCountry: "IN",
};

export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["RealEstateAgent", "Organization"],
    "@id": ORG_ID,
    name: SITE_NAME,
    alternateName: ["Lilasons RR Realty", "Lilasons Developers", "Lilasons Group"],
    url: SITE_URL,
    logo: absUrl("/icon-512.png"),
    image: absUrl(OG_IMAGE),
    slogan: `${BRAND.headline}. ${BRAND.tagline}.`,
    description:
      "Lilasons RR Realty Developers is a real estate developer in Chhatrapati Sambhaji Nagar (Aurangabad), Maharashtra, part of the Lilasons Group legacy since 1971. It builds RERA-registered flats, row houses, N.A. plots and commercial spaces in Golwadi, Paithan Road, Itkheda, Patoda, Railway Station Road and Jalna Road.",
    email: BRAND.email.toLowerCase(),
    telephone: e164(BRAND.phones[0]),
    address: postalAddress,
    areaServed: [
      { "@type": "City", name: "Chhatrapati Sambhaji Nagar", alternateName: "Aurangabad" },
      { "@type": "AdministrativeArea", name: "Marathwada, Maharashtra" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "17:00",
      },
    ],
    contactPoint: BRAND.phones.map((p) => ({
      "@type": "ContactPoint",
      telephone: e164(p),
      contactType: "sales",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi", "Marathi"],
    })),
    knowsAbout: [
      "Residential flats",
      "Row houses",
      "N.A. plots",
      "Commercial offices and showrooms",
      "RERA-registered real estate",
      "Real estate in Chhatrapati Sambhaji Nagar",
    ],
    hasMap: `https://www.google.com/maps/search/?api=1&query=${BRAND.mapsQuery}`,
  };
}

export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    alternateName: "Lilasons RR Realty",
    inLanguage: "en-IN",
    publisher: { "@id": ORG_ID },
  };
}

export function breadcrumbLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absUrl(it.path),
    })),
  };
}

export function projectsListLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Lilasons RR Realty Developers projects in Chhatrapati Sambhaji Nagar",
    itemListElement: PROJECTS.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: absUrl(p.href),
      name: p.title,
    })),
  };
}

const PROJECT_TYPE = {
  Residential: "ApartmentComplex",
  "Luxury Living": "ApartmentComplex",
  "Row House": "Residence",
  "Plotted Development": "Place",
  Commercial: "Place",
};

export function projectLd(project) {
  const seo = PROJECT_SEO[project.slug] || {};
  const url = absUrl(project.href);
  const images = [project.image, ...(project.gallery || [])].filter(Boolean).map(absUrl);
  const place = {
    "@type": PROJECT_TYPE[project.category] || "Place",
    "@id": `${url}#place`,
    name: project.title,
    description: seo.description || project.summary,
    url,
    image: [...new Set(images)].slice(0, 6),
    address: {
      "@type": "PostalAddress",
      streetAddress: project.address,
      addressLocality: "Chhatrapati Sambhaji Nagar",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    amenityFeature: (project.highlights || []).map((name) => ({
      "@type": "LocationFeatureSpecification",
      name,
      value: true,
    })),
  };
  if (project.rera) place.identifier = { "@type": "PropertyValue", name: "MahaRERA", value: project.rera };

  return {
    "@context": "https://schema.org",
    "@graph": [
      place,
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: seo.title || project.title,
        description: seo.description || project.summary,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": `${url}#place` },
        provider: { "@id": ORG_ID },
        primaryImageOfPage: images[0],
      },
    ],
  };
}

export function articleLd(post) {
  const url = absUrl(`/blogs/${post.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: absUrl(post.image),
    datePublished: post.date,
    dateModified: post.updated || post.date,
    url,
    mainEntityOfPage: url,
    inLanguage: "en-IN",
    keywords: (post.keywords || []).join(", "),
    articleSection: post.category,
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
  };
}

export function faqLd(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
