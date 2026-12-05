import { SectionHeading } from "@/components/ui/section-heading"
import { NumberedSteps } from "@/components/ui/numbered-steps"
import { howWeWork } from "@/lib/site-content"
import { cn } from "@/lib/utils"

/** The four steps every project follows. */
export function HowWeWork({ className }: { className?: string }) {
  return (
    <section className={cn("section-y bg-background", className)}>
      <div className="site-container">
        <div className="mb-14 grid gap-6 lg:mb-20 lg:grid-cols-2 lg:items-end lg:gap-16">
          <SectionHeading title="From listening to lasting change" />
          <p className="max-w-md text-lg leading-relaxed text-muted-foreground lg:justify-self-end">
            Every project follows the same four steps, so the work fits the community and the results are there for
            everyone to see.
          </p>
        </div>
        <NumberedSteps steps={howWeWork} />
      </div>
    </section>
  )
}
