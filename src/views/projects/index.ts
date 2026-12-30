import type { Metadata } from "next";

import { projects } from "@/data/projects";
import { generateMetadata as buildMetadata } from "@/utils/seo/generate-page-metadata";

export { ProjectDetailView } from "./project-detail";

export const projectStaticParams = projects.map((project) => ({
  slug: project.slug,
}));

export function getProjectMetadata(slug: string): Metadata {
  const project = projects.find((item) => item.slug === slug);
  if (!project) {
    return buildMetadata({
      title: "Project Not Found",
      noIndex: true,
    });
  }

  return buildMetadata({
    title: `${project.name} — ${project.role}`,
    description: project.summary,
    url: `/projects/${project.slug}`,
    keywords: [project.name, ...project.tags, "Sardar Hussain"],
  });
}
