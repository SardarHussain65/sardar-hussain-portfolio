import type { Metadata } from "next";

import {
  ServiceDetailView,
  getServiceMetadata,
  serviceStaticParams,
} from "@/views/services";

export function generateStaticParams() {
  return serviceStaticParams;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return getServiceMetadata(slug);
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ServiceDetailView slug={slug} />;
}
