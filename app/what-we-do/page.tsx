import type { Metadata } from "next"
import { PageHero } from "@/components/ui/page-hero"
import { focusAreas } from "@/lib/focus-areas"
import { SectionHeading } from "@/components/ui/section-heading"
import { FocusAreasGrid } from "@/components/sections/focus-areas"
import { HowWeWork } from "@/components/sections/how-we-work"
import { GoalsSection } from "@/components/sections/goals-section"
import { GetInvolved } from "@/components/projects/get-involved"
import { photos } from "@/lib/media"

export const metadata: Metadata = {
  title: "What We Do - Team555 Nepal",
  description:
    "Team555 Nepal works in six areas: support for schools, clean-ups and planting, blood donation, community service, events and music, and support for other groups. See how we work and the goals we are working toward.",
}

export default function WhatWeDoPage() {
  return (
    <>
      <PageHero
        tagline="What We Do"
        title="Six areas, one commitment"
        description="Forest clean-ups and tree planting, blood donation camps, road-safety signs and water stalls, charity rides to rural schools, events and concerts, and support for other groups."
        imageSrc={photos.cleanupDriveBags.src}
        jumpLinks={focusAreas.map((area) => ({ href: `/what-we-do/${area.slug}`, label: area.title }))}
      />

      <section className="section-y bg-background">
        <div className="site-container">
          <div className="mb-14 lg:mb-16">
            <SectionHeading
              title={
                <>
                  Where our volunteers <em>show up</em>
                </>
              }
              description="Each one has its own page with what we have done so far. Choose one to see the photos and details."
            />
          </div>
          <FocusAreasGrid />
        </div>
      </section>

      <HowWeWork className="bg-secondary" />
      <GoalsSection className="bg-background" />
      <GetInvolved />
    </>
  )
}
