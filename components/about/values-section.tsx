import { SectionHeading } from "@/components/ui/section-heading"

const values = [
  {
    title: "Compassion First",
    description: "We lead with empathy, showing up for friends and strangers alike with an open heart and warm smile.",
  },
  {
    title: "Beautiful Connections",
    description: "We truly believe that authentic relationships and shared joy are the foundations of any thriving community.",
  },
  {
    title: "Joyful Actions",
    description: "Whether small or grand, every supportive action we take is rooted in the joy of making someone's day.",
  },
  {
    title: "Uplifting Growth",
    description: "We inspire each other to grow in kindness, patience, and love every single day.",
  },
  {
    title: "Trust & Warmth",
    description: "We create safe, welcoming spaces where everyone feels comfortable being their true, beautiful selves.",
  },
  {
    title: "Global Harmony",
    description: "While we start at home, our ultimate dream is a deeply connected world where everyone cares for one another.",
  },
]

export function ValuesSection() {
  return (
    <section id="values" className="section-y bg-foreground">
      <div className="site-container">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <SectionHeading tone="dark" title="The principles that guide us" className="lg:col-span-4" />

          {/* A ruled two-column list: the words carry the values, no icon tiles */}
          <ul className="grid gap-x-12 sm:grid-cols-2 lg:col-span-8">
            {values.map((value) => (
              <li key={value.title} className="border-t border-background/20 py-7">
                <h3 className="font-display text-2xl text-background">{value.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-background/75">{value.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
