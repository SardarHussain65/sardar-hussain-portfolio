import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { getProjectStructuredData } from "@/utils/seo/structured-data";

export function ProjectDetailView({ slug }: { slug: string }) {
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  const relatedServices = services.filter((s) =>
    s.relatedProjectSlugs.includes(project.slug),
  );
  const otherProjects = projects.filter((item) => item.slug !== project.slug);
  const schema = getProjectStructuredData(project);

  return (
    <div className="min-h-lvh w-full bg-background font-sans text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <header className="mx-auto w-full max-w-5xl px-4 pb-10 pt-16 sm:px-8 sm:pt-24">
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs font-mono text-text-muted">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-foreground transition-colors duration-[var(--duration-fast)] ease-entrance hover:text-mint-text"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
            <span>{site.name}</span>
          </Link>
          <span aria-hidden>/</span>
          <Link
            href="/#projects"
            className="transition-colors duration-[var(--duration-fast)] ease-entrance hover:text-foreground"
          >
            Projects
          </Link>
          <span aria-hidden>/</span>
          <span>{project.name}</span>
        </nav>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-mint-text">
            {project.role}
          </span>
          {project.status ? (
            <span className="inline-flex items-center rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-mint-text">
              {project.status}
            </span>
          ) : null}
        </div>

        <h1 className="mt-4 text-3xl font-medium leading-display tracking-tight text-foreground sm:text-5xl">
          {project.name} — Case Study
        </h1>

        <p className="mt-4 max-w-3xl text-base leading-relaxed text-foreground/90 sm:text-lg">
          {project.summary}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-mint px-5 py-2.5 text-xs font-semibold text-background transition-opacity duration-[var(--duration-fast)] ease-entrance hover:opacity-90"
            >
              <span>Visit Live Platform</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </a>
          ) : null}
          {project.storeUrl ? (
            <a
              href={project.storeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-mint px-5 py-2.5 text-xs font-semibold text-background transition-opacity duration-[var(--duration-fast)] ease-entrance hover:opacity-90"
            >
              <span>View on Google Play</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </a>
          ) : null}
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface px-5 py-2.5 text-xs font-medium text-foreground transition-colors duration-[var(--duration-fast)] ease-entrance hover:border-mint hover:text-mint-text"
          >
            <span>Build Something Similar</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl space-y-14 px-4 pb-24 sm:px-8">
        {/* Problem & Solution */}
        <section aria-label="Problem and Solution" className="grid gap-4 sm:grid-cols-2">
          <article className="rounded-2xl border border-border-subtle bg-surface p-6">
            <h2 className="font-mono text-xs font-medium uppercase tracking-widest text-violet-text">
              The Challenge
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-foreground sm:text-base">
              {project.problem}
            </p>
          </article>
          <article className="rounded-2xl border border-border-subtle bg-surface p-6">
            <h2 className="font-mono text-xs font-medium uppercase tracking-widest text-mint-text">
              How I Solved It
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-foreground sm:text-base">
              {project.solution}
            </p>
          </article>
        </section>

        {/* Highlights */}
        <section aria-labelledby="highlights-heading">
          <h2
            id="highlights-heading"
            className="text-2xl font-medium leading-display tracking-tight text-foreground"
          >
            Key Achievements &amp; Highlights
          </h2>
          <ul className="mt-4 space-y-3">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex gap-3 text-sm font-medium leading-relaxed text-foreground sm:text-base"
              >
                <span
                  aria-hidden
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mint"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Screenshots */}
        {project.images.length > 0 ? (
          <section aria-labelledby="screens-heading">
            <h2
              id="screens-heading"
              className="text-2xl font-medium leading-display tracking-tight text-foreground"
            >
              Product Screens
            </h2>
            <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
              {project.images.map((shot) => (
                <li
                  key={shot.src}
                  className={
                    project.deviceType === "tv" ? "col-span-2" : "col-span-1"
                  }
                >
                  <div
                    className={`relative overflow-hidden rounded-xl border border-border-subtle bg-surface ${
                      project.deviceType === "tv"
                        ? "aspect-video"
                        : "aspect-[9/19]"
                    }`}
                  >
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      fill
                      sizes={
                        project.deviceType === "tv"
                          ? "(max-width: 640px) 100vw, 480px"
                          : "(max-width: 640px) 50vw, 240px"
                      }
                      className="object-cover object-top"
                    />
                  </div>
                  <p className="mt-2 font-mono text-xs text-text-muted">
                    {shot.label}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {/* Tech Stack */}
        <section aria-labelledby="stack-heading">
          <h2
            id="stack-heading"
            className="text-2xl font-medium leading-display tracking-tight text-foreground"
          >
            Technologies Used
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-xl border border-border-subtle bg-surface px-3.5 py-2 font-mono text-xs text-foreground"
              >
                {tag}
              </li>
            ))}
          </ul>
        </section>

        {/* Related Specialties & Other Projects */}
        <section
          aria-labelledby="more-links-heading"
          className="space-y-6 border-t border-border-subtle pt-10"
        >
          {relatedServices.length > 0 ? (
            <div>
              <h2
                id="more-links-heading"
                className="font-mono text-xs uppercase tracking-widest text-text-muted"
              >
                Related Services
              </h2>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {relatedServices.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-4 py-2 text-xs font-medium text-mint-text transition-opacity duration-[var(--duration-fast)] ease-entrance hover:opacity-80"
                  >
                    <span>{service.shortLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </Link>
                ))}
              </div>
            </div>
          ) : null}

          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-text-muted">
              More Case Studies
            </p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {otherProjects.map((item) => (
                <Link
                  key={item.slug}
                  href={`/projects/${item.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-4 py-2 text-xs font-medium text-foreground transition-colors duration-[var(--duration-fast)] ease-entrance hover:border-mint hover:text-mint-text"
                >
                  <span>{item.name}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
