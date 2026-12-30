import type { Metadata } from "next";

import { getServiceBySlug, services } from "@/data/services";
import { generateMetadata as buildMetadata } from "@/utils/seo/generate-page-metadata";

export { ServiceDetailView } from "./service-detail";

export const serviceStaticParams = services.map((service) => ({
  slug: service.slug,
}));

export function getServiceMetadata(slug: string): Metadata {
  const service = getServiceBySlug(slug);
  if (!service) {
    return buildMetadata({
      title: "Specialty Not Found",
      noIndex: true,
    });
  }

  return buildMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    url: `/services/${service.slug}`,
    keywords: [...service.keywords],
  });
}
