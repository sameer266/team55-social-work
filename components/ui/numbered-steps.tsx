import { cn } from "@/lib/utils"

export type NumberedStep = { title: string; description: string }

/**
 * A real sequence, shown as numbered crimson markers joined by a rule. The rule runs between markers only,
 * never through text: vertical on mobile, horizontal on desktop. Used by How we work and the Join steps.
 */
export function NumberedSteps({ steps, className }: { steps: NumberedStep[]; className?: string }) {
  return (
    <ol className={cn("grid gap-0 lg:gap-8", steps.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3", className)}>
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1
        return (
          <li key={step.title} className="relative grid grid-cols-[3rem_1fr] gap-x-5 lg:block">
            <div className="flex flex-col items-center lg:flex-row lg:items-center lg:gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-crimson font-display text-xl text-crimson-foreground">
                <span className="sr-only">Step </span>
                {index + 1}
              </span>
              {!isLast && <span aria-hidden="true" className="w-0.5 flex-1 bg-foreground/15 lg:h-0.5 lg:w-auto" />}
            </div>
            <div className={cn("pb-10 lg:pb-0", isLast && "pb-0")}>
              <h3 className="pt-2.5 font-display text-2xl text-foreground lg:mt-7 lg:pt-0 lg:text-3xl">{step.title}</h3>
              <p className="mt-3 max-w-xs text-base leading-relaxed text-muted-foreground">{step.description}</p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
