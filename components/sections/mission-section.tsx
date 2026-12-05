import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { SectionHeading } from "@/components/ui/section-heading"
import { organization } from "@/lib/site-content"

/** Who we are, mission, vision and philosophy: the context block used on Home and About. */
export function MissionSection({ showAboutLink = true }: { showAboutLink?: boolean }) {
  return (
    <section id="mission" className="section-y bg-secondary">
      <div className="site-container">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading title={<>Youth-led, community&#8209;first, since {organization.founded}</>} />
            <div className="mt-7 space-y-5 text-lg leading-relaxed text-muted-foreground">
              {organization.whoWeAre.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            {showAboutLink && (
              <Link
                href="/about"
                className="mt-8 inline-flex min-h-11 items-center gap-2 font-semibold text-foreground underline decoration-foreground/30 underline-offset-8 hover:decoration-foreground"
              >
                Read our full story
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            {/* The philosophy is the line people remember, so it gets the display face at size */}
            <figure className="border-l-4 border-crimson pl-6 sm:pl-8">
              <blockquote className="font-display text-3xl text-foreground sm:text-4xl lg:text-5xl">
                {organization.philosophy}
              </blockquote>
              <figcaption className="mt-5 text-base text-muted-foreground">Our philosophy</figcaption>
            </figure>

            <dl className="mt-14 divide-y divide-foreground/10 border-y border-foreground/10">
              <div className="grid gap-2 py-6 sm:grid-cols-[8rem_1fr] sm:gap-6">
                <dt className="font-semibold text-foreground">Our mission</dt>
                <dd className="text-lg leading-relaxed text-muted-foreground">{organization.mission}</dd>
              </div>
              <div className="grid gap-2 py-6 sm:grid-cols-[8rem_1fr] sm:gap-6">
                <dt className="font-semibold text-foreground">Our vision</dt>
                <dd className="text-lg leading-relaxed text-muted-foreground">{organization.vision}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
