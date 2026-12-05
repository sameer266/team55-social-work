import { PageHero } from "@/components/ui/page-hero"
import { photos } from "@/lib/media"

export function GalleryHero() {
  return (
    <PageHero
      tagline="Our Gallery"
      title="Moments of impact"
      description="Photos and videos from our 2026 campaigns: clean-up drives, blood donation camps, tree planting, the charity ride to school, and our treks."
      imageSrc={photos.teamFlagStatue.src}
    />
  )
}
