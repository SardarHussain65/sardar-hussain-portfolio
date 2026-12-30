import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";

import { projects } from "@/data/projects";
import { getServiceBySlug, services } from "@/data/services";
import { site } from "@/data/site";
import { getServiceStructuredData } from "@/utils/seo/structured-data";

export function ServiceDetailView({ slug }: { slug: string }) {
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const relatedProjects = projects.filter((p) =>
    service.relatedProjectSlugs.includes(p.slug),
  );
  const otherServices = services.filter((s) => s.slug !== service.slug);

  const schema = getServiceStructuredData({
    slug: service.slug,
    name: service.title,
    description: service.metaDescription,
    serviceType: service.serviceType,
    keywords: service.keywords,
    faqs: service.faqs,
  });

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
          <span>{service.shortLabel}</span>
        </nav>

        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-mint-text">
          <Sparkles className="h-3.5 w-3.5" aria-hidden />
          <span>{service.eyebrow}</span>
        </div>

        <h1 className="mt-5 max-w-4xl text-3xl font-medium leading-display tracking-tight text-foreground sm:text-5xl">
          {service.title}
        </h1>

        <p className="mt-5 max-w-3xl text-base leading-relaxed text-foreground/90 sm:text-lg">
          {service.intro}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 rounded-full bg-mint px-6 py-3 text-sm font-semibold text-background transition-opacity duration-[var(--duration-fast)] ease-entrance hover:opacity-90"
          >
            <span>Discuss a Project</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface px-5 py-3 text-sm font-medium text-foreground transition-colors duration-[var(--duration-fast)] ease-entrance hover:border-mint hover:text-mint-text"
          >
            <span>WhatsApp Directly</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl space-y-16 px-4 pb-24 sm:px-8">
        {/* Core Capabilities */}
        <section aria-labelledby="capabilities-heading">
          <h2
            id="capabilities-heading"
            className="text-2xl font-medium leading-display tracking-tight text-foreground sm:text-3xl"
          >
            What I Build &amp; Deliver
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {service.capabilities.map((cap) => (
              <article
                key={cap.title}
                className="rounded-2xl border border-border-subtle bg-surface p-6"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-mint-text"
                    aria-hidden
                  />
                  <div>
                    <h3 className="text-base font-semibold text-foreground">
                      {cap.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-text-muted">
                      {cap.detail}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Tech Stack */}
        <section aria-labelledby="tech-heading">
          <h2
            id="tech-heading"
            className="text-2xl font-medium leading-display tracking-tight text-foreground sm:text-3xl"
          >
            Core Technologies &amp; Tools
          </h2>
          <ul className="mt-5 flex flex-wrap gap-2.5">
            {service.techStack.map((tech) => (
              <li
                key={tech}
                className="rounded-xl border border-border-subtle bg-surface px-3.5 py-2 font-mono text-xs text-foreground"
              >
                {tech}
              </li>
            ))}
          </ul>
        </section>

        {/* Proof from Shipped Work */}
        {relatedProjects.length > 0 ? (
          <section aria-labelledby="work-heading">
            <h2
              id="work-heading"
              className="text-2xl font-medium leading-display tracking-tight text-foreground sm:text-3xl"
            >
              Related Shipped Projects
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {relatedProjects.map((project) => (
                <article
                  key={project.slug}
                  className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface p-6"
                >
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-mint-text">
                      {project.role}
                    </p>
                    <h3 className="mt-2 text-xl font-medium text-foreground">
                      {project.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-text-muted">
                      {project.summary}
                    </p>
                  </div>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-mint-text hover:underline"
                    >
                      <span>View Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                    </Link>
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-mono text-text-muted hover:text-foreground"
                      >
                        <span>Live Site</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden />
                      </a>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </section>
        ) : null}

        {/* FAQs */}
        <section aria-labelledby="faq-heading">
          <h2
            id="faq-heading"
            className="text-2xl font-medium leading-display tracking-tight text-foreground sm:text-3xl"
          >
            Frequently Asked Questions
          </h2>
          <div className="mt-6 space-y-4">
            {service.faqs.map((faq) => (
              <article
                key={faq.question}
                className="rounded-2xl border border-border-subtle bg-surface p-6"
              >
                <h3 className="text-base font-semibold text-foreground">
                  {faq.question}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Cross-linking to other specialties */}
        <section
          aria-labelledby="more-services-heading"
          className="border-t border-border-subtle pt-12"
        >
          <h2
            id="more-services-heading"
            className="font-mono text-xs uppercase tracking-widest text-text-muted"
          >
            Other Specialties
          </h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {otherServices.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-4 py-2 text-xs font-medium text-foreground transition-colors duration-[var(--duration-fast)] ease-entrance hover:border-mint hover:text-mint-text"
              >
                <span>{item.shortLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            ))}
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-4 py-2 text-xs font-medium text-text-muted transition-colors duration-[var(--duration-fast)] ease-entrance hover:text-foreground"
            >
              <span>Full Portfolio</span>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
