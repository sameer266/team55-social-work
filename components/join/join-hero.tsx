import { PageHero } from "@/components/ui/page-hero"
import { photos } from "@/lib/media"

export function JoinHero() {
  return (
    <PageHero
      tagline="Get Involved"
      title={
        <>
          Your Nepal <em>needs you</em>
        </>
      }
      description="Whether you can spare 2 hours a week or 20, there is meaningful work waiting for you. No experience needed, just the will to show up."
      imageSrc={photos.teamGroupTent.src}
      imagePosition="50% 12%"
      jumpLinks={[
        { href: "#options", label: "Ways to help" },
        { href: "#how-it-works", label: "How it works" },
        { href: "#register", label: "Apply now" },
        { href: "#faq", label: "FAQ" },
      ]}
    />
  )
}
