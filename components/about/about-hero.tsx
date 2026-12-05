import { PageHero } from "@/components/ui/page-hero"
import { photos } from "@/lib/media"

export function AboutHero() {
  return (
    <PageHero
      tagline="About Team555"
      title={
        <>
          Youth leading the way to a <em>stronger Nepal</em>
        </>
      }
      description="We are a young volunteer group from Bhaktapur, started in 2024, who believe service to the community is the best kind of leadership."
      imageSrc={photos.teamGroupPark.src}
      imagePosition="50% 85%"
      jumpLinks={[
        { href: "#story", label: "Our story" },
        { href: "#mission", label: "Mission & vision" },
        { href: "#values", label: "Values" },
        { href: "#journey", label: "Journey" },
      ]}
    />
  )
}
