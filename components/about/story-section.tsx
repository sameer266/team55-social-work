import Image from "next/image"
import { SectionHeading } from "@/components/ui/section-heading"
import { formatStat, organization, siteStats } from "@/lib/site-content"
import { photos } from "@/lib/media"

export function StorySection() {
  return (
    <section id="story" className="section-y bg-background">
      <div className="site-container">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-6">
            <SectionHeading
              title="From a few friends to a volunteer family"
            />
            <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-muted-foreground">
              <p>
                Team555 started in 2024 with a few friends in Bhaktapur and a simple idea: if something
                in our neighbourhood needs doing, we can do it ourselves.
              </p>
              <p>
                Clean-up drives on forest trails became our regular work. Friends brought friends, and by 2026 more than
                50 volunteers were turning up for a single clean-up drive. Along the way we added blood donation
                camps, road-safety signs, a drinking water stall, tree planting, and a charity ride to a rural school.
              </p>
              <p>
                We are young volunteers, still small and still learning. We call ourselves
                टिम ५५५ परिवार, the Team555 family, because that is what it feels like.
              </p>
            </div>
            <blockquote className="mt-10 max-w-xl border-l-4 border-crimson pl-6">
              <p className="font-display text-xl leading-snug text-foreground">
                "We don't need a grand reason to help. Kindness itself is the purpose."
              </p>
            </blockquote>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:col-start-8 lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-muted">
              <Image
                src={photos.teamGroupSteps.src}
                alt={photos.teamGroupSteps.alt}
                fill
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="object-cover"
              />
            </div>
            {/* Plain caption instead of floating stat badges */}
            <p className="mt-4 text-base text-muted-foreground">
              Founded in {organization.founded}. Today, {formatStat(siteStats[0])} {siteStats[0].label.toLowerCase()}.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
