import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { SectionHeading } from "@/components/ui/section-heading"
import { formatStat, joinCtaLabel, siteStats } from "@/lib/site-content"

// The three ways in, as a plain ruled list. Donate keeps marigold, the colour reserved for giving.
const ctaOptions = [
  {
    title: "Volunteer",
    description: `Join ${formatStat(siteStats[0])} young Nepalis working in their own communities.`,
    link: "/join#volunteer",
    linkText: "How volunteering works",
    giving: false,
  },
  {
    title: "Donate",
    description: "Help pay for rubbish bags, saplings, road-safety signs, and school supplies.",
    link: "/join#donate",
    linkText: "Ways to give",
    giving: true,
  },
  {
    title: "Partner with us",
    description: "Schools, businesses, and organisations can run programmes with us.",
    link: "/join#partner",
    linkText: "Partnership options",
    giving: false,
  },
]

/** Closing call to action: one main button plus the three ways to help. Reused on inner pages via GetInvolved. */
export function CTASection({
  title = "Ready to make a difference?",
  description = "Give your time, your money, or your organisation's reach. Each one keeps a project running.",
}: {
  title?: string
  description?: string
}) {
  return (
    <section className="section-y bg-foreground">
      <div className="site-container">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading tone="dark" title={title} description={description} />
            <Link href="/join" className="btn mt-9 bg-crimson text-crimson-foreground hover:bg-crimson/90">
              {joinCtaLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <ul className="divide-y divide-background/15 border-y border-background/15 lg:col-span-6 lg:col-start-7">
            {ctaOptions.map((option) => (
              <li key={option.title}>
                <Link href={option.link} className="group grid gap-2 py-7 sm:grid-cols-[1fr_auto] sm:items-end sm:gap-8">
                  <span>
                    <span className="block font-display text-3xl text-background">{option.title}</span>
                    <span className="mt-2 block text-base leading-relaxed text-background/75">{option.description}</span>
                  </span>
                  <span
                    className={`inline-flex items-center gap-2 font-semibold underline-offset-8 group-hover:underline ${
                      option.giving ? "text-marigold" : "text-accent"
                    }`}
                  >
                    {option.linkText}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
