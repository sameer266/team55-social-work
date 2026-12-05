import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  ChevronRight,
  Heart,
  MapPin,
  Users,
} from "lucide-react"
import { socialProjects } from "@/lib/social-projects"
import { focusAreaForCategory } from "@/lib/focus-areas"
import { testimonials } from "@/lib/site-content"
import { ProjectCard } from "@/components/projects/project-card"
import { SectionHeading } from "@/components/ui/section-heading"
import { TestimonialCard } from "@/components/sections/testimonials"

type ProjectPageProps = {
  params: Promise<{ id: string }>
}

export function generateStaticParams() {
  return socialProjects.map((project) => ({ id: project.id }))
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { id } = await params
  const project = socialProjects.find((item) => item.id === id)

  if (!project) return { title: "Project not found | Team555 Nepal" }

  return {
    title: `${project.title} | Team555 Nepal`,
    description: project.description,
  }
}

// Body headings carry no icon chips: the words name the section
const sectionTitle = "font-display text-3xl text-foreground sm:text-4xl"

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { id } = await params
  const index = socialProjects.findIndex((item) => item.id === id)

  if (index === -1) notFound()

  const project = socialProjects[index]
  const area = focusAreaForCategory(project.category)
  const voice = testimonials.find((testimonial) => testimonial.category === project.category)

  // Same-area projects first, then the rest, so the related row is never empty
  const related = [
    ...socialProjects.filter((item) => item.id !== project.id && item.category === project.category),
    ...socialProjects.filter((item) => item.id !== project.id && item.category !== project.category),
  ].slice(0, 3)

  const previous = socialProjects[index - 1]
  const next = socialProjects[index + 1]

  const facts = [
    { icon: MapPin, label: "Location", value: project.location },
    { icon: Users, label: "Volunteers", value: project.volunteers },
    { icon: CalendarDays, label: "Timeline", value: project.year },
  ]

  return (
    <article>
      {/* Header */}
      <header className="border-b border-border bg-background">
        <div className="site-container pb-14 pt-28 lg:pb-20 lg:pt-36">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
              <li className="flex items-center gap-1.5">
                <Link href="/projects" className="hover:text-foreground">Projects</Link>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </li>
              {area && (
                <li className="flex items-center gap-1.5">
                  <Link href={`/what-we-do/${area.slug}`} className="hover:text-foreground">{area.title}</Link>
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </li>
              )}
              <li aria-current="page" className="font-medium text-foreground">{project.title}</li>
            </ol>
          </nav>

          <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div>
              <p className="text-base font-semibold text-accent-ink">{project.category}</p>
              <h1 className="mt-4 font-display text-5xl text-foreground sm:text-6xl lg:text-7xl">{project.title}</h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{project.description}</p>
              {/* Facts as a plain inline list under a rule, not pill chips */}
              <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-3 border-t border-border pt-5">
                {facts.map((fact) => (
                  <li key={fact.label} className="inline-flex items-center gap-2 text-base text-foreground">
                    <fact.icon className="h-4 w-4 text-accent-ink" aria-hidden="true" />
                    <span className="sr-only">{fact.label}:</span>
                    {fact.value}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-muted">
              <Image src={project.image} alt="" fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            </div>
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="site-container section-y">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-16 lg:col-span-8">
            <section aria-labelledby="challenge">
              <h2 id="challenge" className={sectionTitle}>
                The challenge
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{project.challenge}</p>
            </section>

            <section aria-labelledby="approach">
              <h2 id="approach" className={sectionTitle}>
                Our approach
              </h2>
              {/* A real order of work, so numbered, in ruled rows rather than boxes */}
              <ol className="mt-8 divide-y divide-border border-y border-border">
                {project.approach.map((step, stepIndex) => (
                  <li key={step} className="flex items-start gap-5 py-5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-crimson font-display text-base text-crimson-foreground">
                      <span className="sr-only">Step </span>
                      {stepIndex + 1}
                    </span>
                    <p className="pt-1 text-lg leading-relaxed text-foreground">{step}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section aria-labelledby="highlights">
              <h2 id="highlights" className={sectionTitle}>
                Project highlights
              </h2>
              <ul className="mt-8 grid gap-x-8 sm:grid-cols-3">
                {project.achievements.map((achievement) => (
                  <li key={achievement} className="border-t-2 border-foreground pt-4 pb-6">
                    <p className="font-display text-2xl text-foreground">{achievement}</p>
                  </li>
                ))}
              </ul>
            </section>

            {voice && <TestimonialCard testimonial={voice} />}
          </div>

          {/* Sidebar: facts and actions stay in view while reading */}
          <aside className="lg:col-span-4">
            <div className="space-y-5 lg:sticky lg:top-28">
              <div className="rounded-lg border border-border bg-card p-6 sm:p-7">
                <h2 className="text-xs font-semibold text-muted-foreground">At a glance</h2>
                <dl className="mt-5 divide-y divide-border">
                  {facts.map((fact) => (
                    <div key={fact.label} className="flex items-center gap-4 py-3.5">
                      <fact.icon className="h-4 w-4 shrink-0 text-accent-ink" aria-hidden="true" />
                      <dt className="text-sm text-muted-foreground">{fact.label}</dt>
                      <dd className="ml-auto text-right text-sm font-semibold text-foreground">{fact.value}</dd>
                    </div>
                  ))}
                  {area && (
                    <div className="flex items-center gap-4 py-3.5">
                      <area.icon className="h-4 w-4 shrink-0 text-accent-ink" aria-hidden="true" />
                      <dt className="text-sm text-muted-foreground">Focus area</dt>
                      <dd className="ml-auto text-right text-sm font-semibold">
                        <Link href={`/what-we-do/${area.slug}`} className="text-foreground underline underline-offset-4 hover:text-accent-ink">
                          {area.title}
                        </Link>
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              <div className="rounded-lg bg-foreground p-6 sm:p-7">
                <h2 className="font-display text-2xl text-background">Be part of this work</h2>
                <p className="mt-2 text-sm leading-relaxed text-background/65">
                  Give your time as a volunteer, or fund the next phase of the project.
                </p>
                <div className="mt-6 space-y-3">
                  <Link
                    href="/join#register"
                    className="flex h-12 items-center justify-center gap-2 rounded-md bg-crimson px-5 text-sm font-semibold text-crimson-foreground transition-colors hover:bg-crimson/90"
                  >
                    Volunteer for this project <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/join#donate"
                    className="flex h-12 items-center justify-center gap-2 rounded-md bg-marigold px-5 text-sm font-semibold text-marigold-foreground transition-colors hover:bg-marigold/85"
                  >
                    <Heart className="h-4 w-4" aria-hidden="true" /> Support with a donation
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Previous / next */}
        <nav aria-label="More projects" className="mt-20 grid gap-4 border-t border-border pt-8 sm:grid-cols-2">
          {previous ? (
            <Link href={`/projects/${previous.id}`} className="group rounded-md p-4 transition-colors hover:bg-muted">
              <span className="text-xs text-muted-foreground">Previous project</span>
              <span className="mt-1 flex items-center gap-2 font-display text-lg text-foreground">
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                {previous.title}
              </span>
            </Link>
          ) : <span />}
          {next && (
            <Link href={`/projects/${next.id}`} className="group rounded-md p-4 text-right transition-colors hover:bg-muted">
              <span className="text-xs text-muted-foreground">Next project</span>
              <span className="mt-1 flex items-center justify-end gap-2 font-display text-lg text-foreground">
                {next.title}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          )}
        </nav>
      </div>

      <section className="border-t border-border bg-secondary section-y">
        <div className="site-container">
          <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              title={
                <>
                  More projects you could <em>join</em>
                </>
              }
            />
            <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-accent-ink">
              View all projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProjectCard key={item.id} project={item} />
            ))}
          </div>
        </div>
      </section>
    </article>
  )
}
