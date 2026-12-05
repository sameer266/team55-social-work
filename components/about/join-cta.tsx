import { NextStep } from "@/components/sections/next-step"
import { formatStat, siteStats } from "@/lib/site-content"

export function JoinCTA() {
  return (
    <NextStep
      title="Ready to write the next chapter?"
      description={`Join ${formatStat(siteStats[0])} young Nepalis who are already making a difference in their own communities.`}
      secondary={{ href: "/what-we-do", label: "See what we do" }}
    />
  )
}
