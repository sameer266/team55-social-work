import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { SectionHeading } from "@/components/ui/section-heading"
import { galleryHighlights } from "@/lib/site-content"
import { cn } from "@/lib/utils"

// Six tiles on a 3-column grid: one 2x2 lead, two stacked beside it, three across the bottom.
// On the 2-column mobile grid the last tile spans both columns so no row is left half empty.
const tileClass = [
  "col-span-2 row-span-2",
  "",
  "",
  "",
  "",
  "col-span-2 md:col-span-1",
]

export function GallerySection() {
  return (
    <section className="section-y bg-background">
      <div className="site-container">
        {/* Header */}
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            title={
              <>
                Moments of <em>impact</em>
              </>
            }
          />
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 self-start text-sm font-semibold text-foreground underline-offset-4 transition-colors hover:text-accent-ink hover:underline md:self-auto"
          >
            View the full gallery
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Gallery Grid */}
        <ul className="grid auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[200px] md:grid-cols-3 md:gap-4 lg:auto-rows-[240px]">
          {galleryHighlights.map((item, index) => (
            <li key={item.photo.src} className={cn("group relative overflow-hidden rounded-md bg-muted", tileClass[index])}>
              <Image
                src={item.photo.src}
                alt={item.photo.alt}
                fill
                sizes={index === 0 ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 50vw, 33vw"}
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Strong bottom scrim so the caption stays readable over bright photos */}
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/95 via-foreground/35 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <p className="text-xs font-semibold text-accent">{item.category}</p>
                <p className={cn("mt-1 font-display leading-snug text-white", index === 0 ? "text-xl sm:text-2xl" : "text-base sm:text-lg")}>
                  {item.title}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
