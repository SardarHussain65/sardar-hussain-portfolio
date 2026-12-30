/**
 * @fileoverview JSON-LD structured data helpers.
 *
 * Structured data lets search engines and AI crawlers understand the site as
 * connected entities (Person, ProfilePage, WebSite, Service, FAQPage,
 * SoftwareApplication, BreadcrumbList) rather than just raw text.
 * Render the output inside a `<script type="application/ld+json">` tag.
 */

import { site } from "@/data/site";
import { projects, type Project } from "@/data/projects";
import { siteConfig } from "@/lib/site";

/** Overrides — a CMS's SEO global passes these; `siteConfig` fills the rest. */
export interface StructuredDataInput {
  /** The person/brand name — `og:site_name`'s twin. */
  name?: string;
  /** The legal name — the author/publisher the metadata carries. */
  legalName?: string;
  description?: string;
  /** The logo — a path under `public/` or an absolute URL. */
  logo?: string;
  /** Profiles elsewhere — `sameAs`. */
  sameAs?: readonly string[];
}

export interface ServiceSchemaInput {
  slug: string;
  name: string;
  description: string;
  serviceType: string;
  keywords: readonly string[];
  faqs: readonly { question: string; answer: string }[];
}

/** A path under `public/` becomes an absolute URL on the site's origin. */
const absolute = (url: string): string =>
  url.startsWith("/") ? `${siteConfig.url}${url}` : url;

const DEFAULT_SAME_AS: readonly string[] = [site.github, site.linkedin];

const KNOWS_ABOUT: readonly string[] = [
  "React Native",
  "Mobile App Development",
  "iOS App Development",
  "Android App Development",
  "Expo",
  "React.js",
  "Next.js",
  "TypeScript",
  "Smart TV App Development",
  "Roku BrightScript",
  "Android TV",
  "Samsung Tizen",
  "LG webOS",
  "HLS Video Streaming",
  "AI Implementation",
  "AI Integration",
  "LangChain",
  "LangGraph",
  "OpenAI API",
  "Model Context Protocol (MCP)",
  "Node.js",
  "PostgreSQL",
  "Socket.IO",
  "Mapbox",
  "Stripe Payments",
];

/**
 * Person + ProfilePage + WebSite + Portfolio ItemList schema for the site root.
 * Emitted once in the root layout so Google and AI search engines recognize
 * Sardar Hussain as a verified developer entity across mobile, Smart TV, React,
 * and AI integration specialties.
 */
export function getSiteStructuredData({
  name = siteConfig.name,
  description = siteConfig.description,
  logo = "/portrait.jpg",
  sameAs = DEFAULT_SAME_AS,
}: StructuredDataInput = {}) {
  const personId = `${siteConfig.url}/#person`;
  const websiteId = `${siteConfig.url}/#website`;
  const profilePageId = `${siteConfig.url}/#profilepage`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name,
        url: siteConfig.url,
        image: absolute(logo),
        jobTitle: "React Native, Mobile, Smart TV & AI Integration Developer",
        description,
        email: `mailto:${site.email}`,
        telephone: site.phoneTel,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Rawalpindi / Islamabad",
          addressCountry: "PK",
        },
        worksFor: {
          "@type": "Organization",
          name: site.company,
        },
        sameAs: [...sameAs],
        knowsAbout: [...KNOWS_ABOUT],
        makesOffer: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "React Native & Mobile App Development",
              url: `${siteConfig.url}/services/react-native-mobile-developer`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Smart TV App Development (Roku, Android TV, Tizen, webOS)",
              url: `${siteConfig.url}/services/smart-tv-app-developer`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "React & Next.js Full-Stack Web Development",
              url: `${siteConfig.url}/services/react-nextjs-developer`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "AI Implementation & Agent Integration",
              url: `${siteConfig.url}/services/ai-integration-developer`,
            },
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name,
        description,
        url: siteConfig.url,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": profilePageId,
        url: siteConfig.url,
        name: siteConfig.title,
        description,
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
      },
      {
        "@type": "ItemList",
        "@id": `${siteConfig.url}/#projects`,
        name: "Featured Mobile, Smart TV & Full-Stack Projects",
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: project.name,
          url: `${siteConfig.url}/projects/${project.slug}`,
        })),
      },
    ],
  };
}

/**
 * Service + FAQPage + BreadcrumbList schema for `/services/[slug]` landing pages.
 */
export function getServiceStructuredData(service: ServiceSchemaInput) {
  const pageUrl = `${siteConfig.url}/services/${service.slug}`;
  const personId = `${siteConfig.url}/#person`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: service.name,
        serviceType: service.serviceType,
        description: service.description,
        url: pageUrl,
        provider: { "@id": personId },
        areaServed: "Worldwide",
        keywords: service.keywords.join(", "),
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: service.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: siteConfig.name,
            item: siteConfig.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: service.name,
            item: pageUrl,
          },
        ],
      },
    ],
  };
}

/**
 * SoftwareApplication + BreadcrumbList schema for `/projects/[slug]` case studies.
 */
export function getProjectStructuredData(project: Project) {
  const pageUrl = `${siteConfig.url}/projects/${project.slug}`;
  const personId = `${siteConfig.url}/#person`;
  const operatingSystem =
    project.deviceType === "tv"
      ? "Roku OS, Android TV, Samsung Tizen, LG webOS"
      : project.category === "fullstack"
        ? "iOS, Android, Web"
        : "iOS, Android";

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${pageUrl}#app`,
        name: project.name,
        description: project.summary,
        url: project.liveUrl ?? project.storeUrl ?? pageUrl,
        operatingSystem,
        applicationCategory:
          project.deviceType === "tv"
            ? "MultimediaApplication"
            : "MobileApplication",
        author: { "@id": personId },
        keywords: project.tags.join(", "),
        ...(project.images[0]
          ? { image: absolute(project.images[0].src) }
          : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: siteConfig.name,
            item: siteConfig.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: project.name,
            item: pageUrl,
          },
        ],
      },
    ],
  };
}
