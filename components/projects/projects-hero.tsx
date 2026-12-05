import { PageHero } from "@/components/ui/page-hero"
import { photos } from "@/lib/media"

export function ProjectsHero() {
  return (
    <PageHero
      tagline="Our Work"
      title={
        <>
          Work that starts with <em>community</em>
        </>
      }
      description="Clean-up drives, blood donation camps, road-safety signs, and a charity ride to school: the campaigns we have run so far, and the ones you can join."
      imageSrc={photos.trekGroupHill.src}
      jumpLinks={[
        { href: "#all-projects", label: "Browse all projects" },
        { href: "/what-we-do", label: "Our focus areas" },
      ]}
    />
  )
}
