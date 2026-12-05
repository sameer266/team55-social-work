import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { SectionHeading } from "@/components/ui/section-heading"
import { focusAreas } from "@/lib/focus-areas"
import { cn } from "@/lib/utils"

/** The six focus areas, photo first, each linking to its detail page. One headline figure each, no boxes. */
export function FocusAreasGrid() {
  return (
    <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {focusAreas.map((area) => {
        const lead = area.outcomes[0]
        return (
          <li key={area.slug} className="flex">
            {/* Column layout so each headline figure lines up across the row, whatever the summary length */}
            <Link href={`/what-we-do/${area.slug}`} className="group flex flex-1 flex-col">
              <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-muted">
                <Image
                  src={area.image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <h3 className="mt-5 font-display text-3xl text-foreground group-hover:text-accent-ink">{area.title}</h3>
              <p className="mt-2 flex-1 text-base leading-relaxed text-muted-foreground">{area.summary}</p>
              {lead && (
                <p className="mt-4 border-t border-border pt-4 text-base text-muted-foreground">
                  <span className="font-display text-2xl text-foreground">{lead.value}</span>{" "}
                  {lead.label.toLowerCase()}
                </p>
              )}
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

export function FocusAreasSection({ className }: { className?: string }) {
  return (
    <section className={cn("section-y bg-background", className)}>
      <div className="site-container">
        <div className="mb-12 flex flex-col gap-6 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            title="Six kinds of work"
            description="Forest clean-ups, blood donation camps, road-safety signs, charity rides to schools, events and concerts, and support for other groups. Each one is run by our volunteers."
          />
          <Link
            href="/what-we-do"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start font-semibold text-foreground underline decoration-foreground/30 underline-offset-8 hover:decoration-foreground lg:self-auto"
          >
            How each one works
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <FocusAreasGrid />
      </div>
    </section>
  )
}
