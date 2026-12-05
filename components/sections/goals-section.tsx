import { SectionHeading } from "@/components/ui/section-heading"
import { goals } from "@/lib/site-content"
import { cn } from "@/lib/utils"

/**
 * Where we are heading and where we stand, as a ruled list: goal on the left, status on the right.
 * Progress bars only appear where there is a real measured figure.
 */
export function GoalsSection({ className }: { className?: string }) {
  return (
    <section className={cn("section-y bg-secondary", className)}>
      <div className="site-container">
        <SectionHeading
          title="What we are working toward"
          description="Clear goals keep us honest. Here is what we are aiming for, and where we stand today."
          className="mb-12 lg:mb-16"
        />

        <ul className="border-t-2 border-foreground">
          {goals.map((goal) => (
            <li key={goal.title} className="grid gap-4 border-b border-foreground/15 py-8 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-7">
                <h3 className="font-display text-2xl text-foreground sm:text-3xl">{goal.title}</h3>
                <p className="mt-2 max-w-xl text-base leading-relaxed text-muted-foreground">{goal.description}</p>
              </div>
              <div className="md:col-span-5 md:pt-1">
                <p className="text-sm text-muted-foreground">Where we are</p>
                <p className="mt-1 text-lg font-semibold text-foreground">{goal.progressLabel}</p>
                {goal.progress !== undefined && (
                  <div
                    role="progressbar"
                    aria-label={`${goal.title} progress`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={Math.round(goal.progress * 100)}
                    className="mt-3 h-1.5 overflow-hidden rounded-full bg-foreground/10"
                  >
                    <div className="h-full bg-primary" style={{ width: `${Math.round(goal.progress * 100)}%` }} />
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
