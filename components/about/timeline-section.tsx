import { SectionHeading } from "@/components/ui/section-heading"

// Team555's journey since 2024. The 2026 dates are the capture dates of the team's own photos and videos,
// so each milestone has a photo or video behind it. Add earlier events here as the team confirms them.
const milestones = [
  { date: "2024", title: "Team555 begins", description: "A group of young friends in Bhaktapur come together as Team555, the टिम ५५५ परिवार." },
  { date: "Feb 2026", title: "Planning together", description: "Volunteers meet to plan the year's campaigns, and the first forest clean-ups of the year follow." },
  { date: "Apr 2026", title: "Signs and water", description: "Anti-litter signs go up along forest trails, and volunteers run a free drinking water stall in a town square." },
  { date: "May 2026", title: "Our busiest month", description: "A blood donation programme on 2 May, road-safety signs on 14 May, and our biggest clean-up yet on 16 May, with 50+ volunteers." },
  { date: "Jun 2026", title: "Tree planting day", description: "Volunteers plant saplings by hand on a wooded slope. Clean-up drives continue through July." },
  { date: "Aug 2026", title: "Charity ride to school", description: "Team555 riders join a charity ride to a hillside school, bringing supplies for the students." },
  { date: "Nov 2026", title: "Flag at Thorong La", description: "Members carry the Team555 flag over Thorong La, one of the highest trekking passes in the world." },
  { date: "Dec 2026", title: "Chapakharka clean-up", description: "Members clear litter from the hilltop pine forest at Chapakharka and put up anti-litter signs with partner groups." },
  { date: "Next", title: "What comes next", description: "Regular blood donation camps, more road-safety signs, more school visits, and volunteers beyond Bhaktapur." },
]

export function TimelineSection() {
  return (
    <section id="journey" className="section-y bg-secondary">
      <div className="site-container">
        <div className="mb-14 lg:mb-16">
          <SectionHeading
            title="Our journey so far"
            description="We are a young group. These are the moments we have photos and videos of."
          />
        </div>

        {/* Reads as a timeline: a rule with a marker per milestone, laid out in rows of three on desktop */}
        <ol className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {milestones.map((milestone, index) => {
            const isLast = index === milestones.length - 1
            return (
              <li key={`${milestone.date}-${milestone.title}`} className="relative border-t border-foreground/15 pt-7">
                <span
                  aria-hidden="true"
                  className={`absolute -top-[7px] left-0 h-3.5 w-3.5 rounded-full border-2 ${
                    isLast ? "border-accent-ink bg-background" : "border-accent-ink bg-accent-ink"
                  }`}
                />
                <p className="font-display text-3xl text-accent-ink">{milestone.date}</p>
                <h3 className="mt-3 text-lg font-semibold text-foreground">{milestone.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-muted-foreground">{milestone.description}</p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
