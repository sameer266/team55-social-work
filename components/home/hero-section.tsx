import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { joinCtaLabel, organization, siteStats, formatStat } from "@/lib/site-content"
import { NepalFlag } from "@/components/home/nepal-flag"

/**
 * Opening frame: a big condensed headline beside Nepal's flag waving in the wind.
 * A Himalayan ridge along the bottom, in the snow colour of the next band, carries the eye down into the page.
 */
export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-background pt-24 sm:pt-28 lg:flex lg:min-h-[min(100svh,960px)] lg:items-center lg:pt-32">
      <div className="site-container relative grid items-center gap-6 pb-36 sm:pb-44 lg:grid-cols-12 lg:gap-8 lg:pb-48">
        <div className="lg:col-span-7">
          <h1 className="font-display text-[3.25rem] text-foreground sm:text-7xl lg:text-[5.5rem] xl:text-8xl">
            Young people, working for a stronger Nepal.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            We bring young people together for forest clean-ups, blood donation camps, road-safety campaigns, and
            charity rides to rural schools.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <Link href="/join" className="btn bg-crimson text-crimson-foreground hover:bg-crimson/90">
              {joinCtaLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/projects"
              className="btn border border-foreground/20 text-foreground hover:border-foreground sm:border-0 sm:px-0 sm:underline sm:decoration-foreground/30 sm:underline-offset-8 sm:hover:decoration-foreground"
            >
              See what we have done
            </Link>
          </div>

          {/* Three plain facts, straight from the site's figures */}
          <dl className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-border pt-6">
            <div>
              <dt className="text-sm text-muted-foreground">Founded</dt>
              <dd className="mt-1 font-display text-3xl text-foreground">{organization.founded}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">{siteStats[0].label}</dt>
              <dd className="mt-1 font-display text-3xl text-foreground">{formatStat(siteStats[0])}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Based in</dt>
              <dd className="mt-1 font-display text-3xl text-foreground">Bhaktapur</dd>
            </div>
          </dl>
        </div>

        {/* Nepal's flag, waving. Fixed aspect so the layout never jumps while WebGL starts up */}
        <NepalFlag className="order-first mx-auto aspect-[5/6] w-full max-w-[220px] sm:max-w-[300px] lg:order-none lg:col-span-5 lg:max-w-[460px]" />
      </div>

      {/* Himalayan ridge: two layers of peaks in the snow colour, flowing into the next section */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-28 w-full text-secondary sm:h-36 lg:h-44"
      >
        <path
          fill="currentColor"
          opacity="0.55"
          d="M0 200V128l70-22 64 18 82-54 58 30 66-44 92 62 70-30 88 46 110-82 74 40 64-26 96 58 82-34 74 28 90-60 76 44 84-30 64 22 36-6V200Z"
        />
        <path
          fill="currentColor"
          d="M0 200V164l96-28 72 18 104-44 60 26 84-36 108 52 76-18 92 34 120-58 70 30 78-20 104 40 86-24 80 18 96-38 80 28 34-8V200Z"
        />
      </svg>
    </section>
  )
}
