import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { RevealText } from "@/components/ui/RevealText";
import { LineReveal } from "@/components/ui/LineReveal";
import { ProjectCard } from "@/components/work/ProjectCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { getNextProject, getProject, projects } from "@/lib/projects";
import { site } from "@/lib/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: `${project.title} — ${project.category}`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      type: "article",
      title: `${project.title} — ${project.subtitle}`,
      description: project.summary,
      url: `/work/${project.slug}`,
      images: [
        {
          url: project.cover,
          width: 2048,
          height: 1152,
          alt: project.coverAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — ${project.subtitle}`,
      description: project.summary,
      images: [project.cover],
    },
  };
}

const narrativeSections = [
  { key: "challenge", label: "The challenge" },
  { key: "approach", label: "Our approach" },
  { key: "outcome", label: "The outcome" },
] as const;

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const nextProject = getNextProject(project.slug);

  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    headline: `${project.title} — ${project.subtitle}`,
    description: project.summary,
    url: `${site.url}/work/${project.slug}`,
    image: `${site.url}${project.cover}`,
    dateCreated: project.year,
    genre: project.category,
    keywords: project.tags.join(", "),
    creator: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
    },
  };

  return (
    <article className="pt-[76px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema) }}
      />
      {/* Header */}
      <header className="shell relative pb-12 pt-10 md:pt-16">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[26rem] bg-[radial-gradient(60%_100%_at_20%_-20%,rgba(201,255,61,0.1),transparent_65%)]"
          aria-hidden="true"
        />

        <div className="relative">
          <Link
            href="/work"
            className="group inline-flex items-center gap-2 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-ash transition-colors hover:text-lime"
          >
            <ArrowLeft className="size-3.5 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true" />
            All work
          </Link>

          <div className="mt-10 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="eyebrow text-lime">
                {project.category} — {project.year}
                {project.isConcept ? " · Concept study" : ""}
              </p>
              <RevealText
                as="h1"
                trigger="load"
                delay={0.08}
                text={project.title}
                className="display-lg mt-4 uppercase text-white"
                stagger={0.05}
              />
              <p className="accent-serif mt-3 text-xl text-lime md:text-2xl">{project.subtitle}</p>
            </div>

            <div className="lg:col-span-4">
              <LineReveal className="max-w-sm text-sm leading-relaxed text-fog">
                {project.summary}
              </LineReveal>
              <ul className="mt-6 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="border border-white/12 px-2.5 py-1.5 text-[0.56rem] font-semibold uppercase tracking-[0.14em] text-white/55"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </header>

      {/* Cover */}
      <div className="shell">
        <ParallaxImage
          src={project.cover}
          alt={project.coverAlt}
          priority
          className="aspect-[16/10] w-full rounded-[1.5rem] border border-white/10 bg-charcoal md:aspect-[16/8]"
          sizes="(max-width: 1024px) 100vw, 90vw"
          quality={86}
          strength={5}
        />
      </div>

      {/* Meta + narrative */}
      <section className="shell grid gap-12 py-16 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <dl className="sticky top-28 space-y-6">
            <div>
              <dt className="text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-ash">
                Client
              </dt>
              <dd className="mt-1.5 text-sm text-white/85">{project.client}</dd>
            </div>
            <div>
              <dt className="text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-ash">
                Year
              </dt>
              <dd className="mt-1.5 text-sm text-white/85">{project.year}</dd>
            </div>
            <div>
              <dt className="text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-ash">
                Category
              </dt>
              <dd className="mt-1.5 text-sm text-white/85">{project.category}</dd>
            </div>
            <div>
              <dt className="text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-ash">
                Scope
              </dt>
              <dd className="mt-1.5 space-y-1">
                {project.services.map((service) => (
                  <span key={service} className="block text-sm text-white/85">
                    {service}
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt className="text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-ash">
                Status
              </dt>
              <dd className="mt-1.5 text-sm text-white/85">
                {project.isConcept ? "Concept study" : "Delivered"}
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-8 lg:col-start-5">
          <div className="space-y-12 border-t border-white/8">
            {narrativeSections.map((section) => (
              <div key={section.key} className="border-b border-white/8 pb-12">
                <h2 className="text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-lime">
                  {section.label}
                </h2>
                <LineReveal className="mt-4 max-w-2xl text-[1.05rem] leading-relaxed text-white/85 md:text-lg">
                  {project[section.key]}
                </LineReveal>
              </div>
            ))}

            <div>
              <h2 className="text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-lime">
                Highlights
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3 border border-white/8 bg-white/[0.02] p-4">
                    <Check className="mt-0.5 size-4 shrink-0 text-lime" aria-hidden="true" />
                    <span className="text-[0.82rem] leading-relaxed text-fog">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {project.isConcept ? (
              <p className="border border-white/10 bg-white/[0.02] p-5 text-[0.72rem] leading-relaxed text-ash">
                This project is a self-initiated concept study created to explore a problem space.
                It is not a client engagement, and no client data is represented.
              </p>
            ) : null}
          </div>
        </div>
      </section>

      {/* Next project */}
      <section className="shell border-t border-white/8 py-16 md:py-24">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-lime">Next project</p>
            <h2 className="mt-3 font-display text-2xl uppercase tracking-tight text-white md:text-3xl">
              Keep exploring
            </h2>
          </div>
          <Link
            href="/work"
            className="link-line hidden text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-white/60 hover:text-lime sm:block"
          >
            View all projects
          </Link>
        </div>
        <ProjectCard project={nextProject} className="max-w-3xl" />
      </section>

      <CtaBand />
    </article>
  );
}
