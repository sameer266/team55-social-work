import { Check } from "lucide-react"
import { SectionHeading } from "@/components/ui/section-heading"
import { formatStat, siteStats } from "@/lib/site-content"

const options = [
  {
    id: "volunteer",
    title: "Become a volunteer",
    description: `Join ${formatStat(siteStats[0])} active volunteers at clean-ups, blood donation camps, and more.`,
    features: ["Weekend events", "No experience needed", "Shown what to do on the day", "Join any event you like"],
  },
  {
    id: "donate",
    title: "Make a donation",
    description: "Your support pays for the supplies each event needs.",
    features: ["Pays for event supplies", "Photos after every event", "Choose what you support", "Any amount helps"],
  },
  {
    id: "partner",
    title: "Corporate partnership",
    description: "Partner with us for meaningful CSR initiatives and employee volunteer programs.",
    features: ["Custom programs", "Brand visibility", "Employee engagement", "Impact measurement"],
  },
  {
    id: "event",
    title: "Host an event",
    description: "Organize a fundraiser or volunteer drive in your community.",
    features: ["Planning support", "Marketing materials", "Speaker availability", "Event toolkit"],
  },
]

/**
 * The four ways in, as a ruled 2x2 list. Each item keeps its id so /join#donate etc. land on it,
 * and the targeted item gets a crimson (or marigold, for Donate) top rule.
 */
export function JoinOptions() {
  return (
    <section id="options" className="section-y bg-background">
      <div className="site-container">
        <SectionHeading
          title="Choose your path"
          description="Give time, money, or your organisation's reach. Each path has its own way in."
          className="mb-12 lg:mb-16"
        />

        <ul className="grid gap-x-12 md:grid-cols-2">
          {options.map((option) => {
            const giving = option.id === "donate"
            return (
              <li
                key={option.id}
                id={option.id}
                className={`border-t-2 border-foreground py-8 ${giving ? "target:border-marigold" : "target:border-crimson"}`}
              >
                <h3 className="font-display text-3xl text-foreground">{option.title}</h3>
                <p className="mt-3 max-w-md text-lg leading-relaxed text-muted-foreground">{option.description}</p>
                <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                  {option.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2.5 text-base text-foreground">
                      <Check
                        className={`h-4 w-4 shrink-0 ${giving ? "text-marigold-ink" : "text-accent-ink"}`}
                        aria-hidden="true"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
