import type { Metadata } from "next";

import {
  ProjectDetailView,
  getProjectMetadata,
  projectStaticParams,
} from "@/views/projects";

export function generateStaticParams() {
  return projectStaticParams;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return getProjectMetadata(slug);
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ProjectDetailView slug={slug} />;
}
