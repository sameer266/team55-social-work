"use client"

import Image from "next/image"
import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { X, ChevronLeft, ChevronRight, Play, Images, Film } from "lucide-react"
import { cn } from "@/lib/utils"
import { photos, videos, type Photo, type Video } from "@/lib/media"

type CategoryType = "all" | "community" | "education" | "environment" | "healthcare" | "events"

// Every item shows an image in the grid (the photo itself, or a video's poster frame). Videos play in the lightbox
// with native controls. Dates are the capture dates of the original files, where they have one.
interface MediaItem {
  id: number
  image: string
  alt: string
  video?: Video
  title: string
  date?: string
  category: CategoryType
  description: string
  albumId?: number
}

interface Album {
  id: number
  name: string
  cover: Photo
}

const albums: Album[] = [
  { id: 1, name: "Clean-up drives", cover: photos.cleanupGroupForest },
  { id: 2, name: "Blood donation camps", cover: photos.bloodDonationCamp },
  { id: 3, name: "Charity ride to school", cover: photos.charityRideSchool },
  { id: 4, name: "Tree planting", cover: { src: videos.treePlantingDigging.poster, alt: videos.treePlantingDigging.title } },
  { id: 5, name: "Hikes and treks", cover: photos.hikeGroup },
  { id: 6, name: "Chapakharka clean-up", cover: photos.chapakharkaTeamGroup },
]

type ItemInput = Omit<MediaItem, "id" | "image" | "alt">
const fromPhoto = (photo: Photo, rest: ItemInput) => ({ image: photo.src, alt: photo.alt, ...rest })
const fromVideo = (video: Video, rest: Omit<ItemInput, "video" | "date">) => ({
  image: video.poster,
  alt: video.title,
  video,
  date: video.date,
  ...rest,
})

const items: Omit<MediaItem, "id">[] = [
  // Chapakharka clean-up, 19 Dec 2026 (newest first)
  fromVideo(videos.chapakharkaBags, { title: "Bags lined up", category: "environment", albumId: 6, description: "Filling and lining up rubbish bags on the hilltop at Chapakharka." }),
  fromPhoto(photos.chapakharkaTeamGroup, { title: "Clean-up crew at Chapakharka", date: "19 Dec 2026", category: "environment", albumId: 6, description: "Members on the hilltop at Chapakharka before the clean-up." }),
  fromVideo(videos.chapakharkaSign, { title: "Don't litter", category: "environment", albumId: 6, description: "An anti-litter sign with the Team555 logo, put up with partner groups on a pine tree." }),
  fromPhoto(photos.chapakharkaPickingUp, { title: "Picking up litter", date: "19 Dec 2026", category: "environment", albumId: 6, description: "Volunteers clearing the slopes at Chapakharka." }),
  fromPhoto(photos.chapakharkaCarryingBags, { title: "Hauling it out", date: "19 Dec 2026", category: "environment", albumId: 6, description: "Dragging two full rubbish bags across the hilltop." }),
  fromVideo(videos.chapakharkaBagging, { title: "Bagging up", category: "environment", albumId: 6, description: "Bagging rubbish on the hillside at Chapakharka." }),
  fromPhoto(photos.chapakharkaBagsCollected, { title: "What we collected", date: "19 Dec 2026", category: "environment", albumId: 6, description: "Full rubbish bags lined up at the end of the day." }),
  fromPhoto(photos.chapakharkaTeamSitting, { title: "A break among the pines", date: "19 Dec 2026", category: "environment", albumId: 6, description: "Members resting at Chapakharka." }),

  // Clean-up drives
  fromVideo(videos.cleanupSteps, { title: "Carrying it out", category: "environment", albumId: 1, description: "A volunteer hauls a full bag of rubbish up the stone steps at the July clean-up." }),
  fromPhoto(photos.cleanupGroupForest, { title: "Our biggest clean-up", date: "16 May 2026", category: "environment", albumId: 1, description: "More than 50 volunteers with the rubbish they cleared from the forest in a single day." }),
  fromVideo(videos.cleanupForestBags, { title: "Bagging it up", category: "environment", albumId: 1, description: "Volunteers filling rubbish bags in the forest." }),
  fromPhoto(photos.cleanupVolunteersForest, { title: "Two full bags", date: "16 May 2026", category: "environment", albumId: 1, description: "Two volunteers carrying full bags out of the forest." }),
  fromVideo(videos.cleanupStreet, { title: "Roadside clean-up", category: "environment", albumId: 1, description: "Picking up litter along the road at the July clean-up." }),
  fromPhoto(photos.cleanupDriveBags, { title: "Bags collected", category: "environment", albumId: 1, description: "Volunteers gathered with the rubbish bags collected along a forest path." }),
  fromVideo(videos.cleanupCarrying, { title: "Out of the forest", category: "environment", albumId: 1, description: "A volunteer carrying a full bag back to the road." }),
  fromPhoto(photos.cleanupForestPath, { title: "Along the trail", date: "5 Mar 2026", category: "environment", albumId: 1, description: "Volunteers picking up litter along a forest trail." }),
  fromVideo(videos.cleanupBushes, { title: "Into the undergrowth", category: "environment", albumId: 1, description: "Clearing litter out of the bushes beside the trail." }),
  fromPhoto(photos.cleanupBagsPit, { title: "Clearing a dumping spot", date: "28 Feb 2026", category: "environment", albumId: 1, description: "Full rubbish bags piled up after clearing an illegal dumping spot." }),
  fromVideo(videos.cleanupTrail, { title: "On the trail", category: "environment", albumId: 1, description: "A clean-up drive on a forest trail." }),
  fromPhoto(photos.teamFlagCape, { title: "After the clean-up", date: "16 May 2026", category: "environment", albumId: 1, description: "A volunteer wearing the Team555 flag at the end of the day." }),
  fromVideo(videos.cleanupBins, { title: "New bins", category: "environment", albumId: 1, description: "Waste bins put out during a clean-up campaign." }),
  fromPhoto(photos.antiLitterSign, { title: "Anti-litter signs", date: "8 Apr 2026", category: "environment", description: "Signs hung on forest trees asking visitors not to litter." }),

  // Blood donation
  fromPhoto(photos.bloodDonationCamp, { title: "Blood donation camp", date: "2 May 2026", category: "healthcare", albumId: 2, description: "Donors and volunteers at the outdoor blood donation camp." }),
  fromPhoto(photos.bloodDonationGroup, { title: "Blood donation programme", date: "2 May 2026", category: "healthcare", albumId: 2, description: "Team555 members and neighbours with the programme banner." }),
  fromPhoto(photos.bloodDonorBanner, { title: "Donors at the camp", category: "healthcare", albumId: 2, description: "A donor giving blood beneath the programme banner." }),
  fromPhoto(photos.bloodDonor, { title: "Giving blood", category: "healthcare", albumId: 2, description: "A young volunteer donating blood at the camp." }),
  fromPhoto(photos.bloodDonor2, { title: "Thumbs up", category: "healthcare", albumId: 2, description: "A donor giving a thumbs up mid-donation." }),
  fromPhoto(photos.bloodDonor3, { title: "First-time donor", category: "healthcare", albumId: 2, description: "A young donor resting while he gives blood." }),
  fromPhoto(photos.bloodBankDonor, { title: "At the blood bank", date: "6 Mar 2026", category: "healthcare", albumId: 2, description: "A member giving blood at a blood bank." }),
  fromPhoto(photos.bloodDonationBanner, { title: "रक्तदान कार्यक्रम", date: "2 May 2026", category: "healthcare", albumId: 2, description: "The banner for our blood donation programme." }),

  // Charity ride to school
  fromPhoto(photos.charityRideSchool, { title: "At the school", date: "23 Aug 2026", category: "education", albumId: 3, description: "Students gathered in the school yard during the charity ride." }),
  fromPhoto(photos.charityRideStudents, { title: "Riders and students", date: "23 Aug 2026", category: "education", albumId: 3, description: "Charity riders standing with students at the school." }),
  fromPhoto(photos.charityRideBanner, { title: "Supplies ready", date: "23 Aug 2026", category: "education", albumId: 3, description: "The charity ride banner, with supplies ready to hand over." }),
  fromPhoto(photos.charityRideRiders, { title: "Meeting the students", date: "23 Aug 2026", category: "education", albumId: 3, description: "Riders greeting students at the hillside school." }),
  fromPhoto(photos.charityRideRider, { title: "On the road", date: "23 Aug 2026", category: "education", albumId: 3, description: "A rider on the mountain road to the school." }),

  // Tree planting
  fromVideo(videos.treePlantingTogether, { title: "Planting together", category: "environment", albumId: 4, description: "Planting a sapling together on the hillside." }),
  fromVideo(videos.treePlantingDigging, { title: "Digging in", category: "environment", albumId: 4, description: "Digging holes for the saplings." }),
  fromVideo(videos.treePlantingSaplings, { title: "Saplings ready", category: "environment", albumId: 4, description: "Saplings in grow bags, ready to plant." }),
  fromVideo(videos.treePlantingHands, { title: "By hand", category: "environment", albumId: 4, description: "Planting and firming the soil by hand." }),
  fromVideo(videos.treePlantingSite, { title: "The planting site", category: "environment", albumId: 4, description: "Arriving at the wooded slope we planted." }),

  // Community service
  fromPhoto(photos.waterDistribution, { title: "Drinking water stall", date: "17 Apr 2026", category: "community", description: "Volunteers at the free drinking water stall in a town square." }),
  fromPhoto(photos.waterStallBanner, { title: "Water for everyone", date: "17 Apr 2026", category: "community", description: "A volunteer with the banner for the free drinking water stall." }),
  fromPhoto(photos.reliefWaterSupplies, { title: "Stocked up", date: "12 Apr 2026", category: "community", description: "Bottled drinking water stocked the week before the stall." }),
  fromPhoto(photos.roadSafetySign, { title: "Road-safety sign", date: "14 May 2026", category: "community", description: "A sign on a hill-road bend reminding drivers to slow down." }),
  fromPhoto(photos.roadSafetySign2, { title: "Slow down", date: "14 May 2026", category: "community", description: "A road-safety sign beside a village path." }),
  fromPhoto(photos.communityVisit, { title: "With our neighbours", date: "29 Jun 2026", category: "community", description: "Volunteers with local elders outside a traditional brick house." }),

  // Events
  fromPhoto(photos.concertSupporter, { title: "Supporting live music", category: "events", description: "Team555 on the big stage screen as an official supporter of a live concert." }),

  // Hikes and treks
  fromPhoto(photos.hikeGroup, { title: "The August hike", date: "8 Aug 2026", category: "events", albumId: 5, description: "Members and friends on a hilltop during the August hike." }),
  fromVideo(videos.hikeSlope, { title: "Up the hillside", category: "events", albumId: 5, description: "The group climbing a hillside on the August hike." }),
  fromPhoto(photos.trekGroupHill, { title: "Hilltop group photo", date: "8 Aug 2026", category: "events", albumId: 5, description: "Everyone together at the top." }),
  fromPhoto(photos.hikeGroupSelfie, { title: "Group selfie", date: "8 Aug 2026", category: "events", albumId: 5, description: "A group selfie on the hike." }),
  fromVideo(videos.hikeWalk, { title: "On the trail", category: "events", albumId: 5, description: "Walking the trail past village houses." }),
  fromPhoto(photos.hikeBuddhaStatue, { title: "Golden Buddha", date: "8 Aug 2026", category: "events", albumId: 5, description: "A golden Buddha statue along the hike." }),
  fromPhoto(photos.hikeMistyRoad, { title: "Into the mist", date: "8 Aug 2026", category: "events", albumId: 5, description: "Looking out over misty hills." }),
  fromPhoto(photos.thorongLaFlag, { title: "Thorong La", date: "18 Nov 2026", category: "events", albumId: 5, description: "The Team555 flag among the prayer flags at Thorong La pass." }),
  fromPhoto(photos.annapurnaBaseCamp, { title: "Annapurna Base Camp", category: "events", albumId: 5, description: "Carrying the Team555 flag to Annapurna Base Camp." }),
  fromPhoto(photos.trekMountainLake, { title: "Mountain lake", category: "events", albumId: 5, description: "A member beside prayer flags at a mountain lake." }),

  // The team
  fromPhoto(photos.teamGroupPark, { title: "The whole team", date: "16 May 2026", category: "events", description: "A large group of volunteers in the park after the May clean-up." }),
  fromPhoto(photos.volunteerMeeting, { title: "Planning meeting", date: "7 Feb 2026", category: "events", description: "Volunteers planning the year's campaigns." }),
  fromVideo(videos.volunteerWorkshop, { title: "Volunteer workshop", category: "events", description: "A workshop with volunteers before a campaign." }),
  fromPhoto(photos.teamNamaste, { title: "Namaste", date: "10 Jun 2026", category: "events", description: "Team555 members greeting with a namaste." }),
  fromPhoto(photos.teamGroupSteps, { title: "On the steps", date: "5 Jun 2026", category: "events", description: "Volunteers sitting together on forest steps." }),
  fromPhoto(photos.teamCertificate, { title: "A certificate for the team", date: "30 May 2026", category: "events", description: "Members holding the team flag and a framed certificate." }),
  fromPhoto(photos.teamLineup, { title: "Lined up", category: "events", description: "Team555 members in a courtyard." }),
  fromPhoto(photos.teamFlagForest, { title: "Flying the flag", date: "17 May 2026", category: "events", description: "Waving the Team555 flag in a forest clearing." }),
  fromVideo(videos.flagInForest, { title: "Our flag", category: "events", description: "The Team555 flag in the forest." }),
  fromPhoto(photos.teamFlagMonastery, { title: "Flag at the monastery", date: "4 Jul 2026", category: "events", description: "The Team555 flag in front of a monastery hung with prayer flags." }),
  fromPhoto(photos.teamFlagStatue, { title: "Flag and statue", category: "events", description: "Members holding the team flag in front of a statue." }),
  fromPhoto(photos.teamGroupTent, { title: "Together", category: "events", description: "Team555 members outside an event tent." }),
]

const mediaItems: MediaItem[] = items.map((item, index) => ({ id: index + 1, ...item }))

const albumCount = (albumId: number) => mediaItems.filter((item) => item.albumId === albumId).length

const categories: { value: CategoryType; label: string }[] = [
  { value: "all", label: "All" },
  { value: "environment", label: "Environment" },
  { value: "healthcare", label: "Blood donation" },
  { value: "education", label: "Schools" },
  { value: "community", label: "Community" },
  { value: "events", label: "Events and treks" },
]

const categoryLabel = (value: CategoryType) => categories.find((cat) => cat.value === value)?.label ?? value

type ViewMode = "all" | "albums"

const PAGE_SIZE = 12 // full rows of two or three

export function GalleryGrid() {
  const [selectedMedia, setSelectedMedia] = useState<number | null>(null)
  const [activeCategory, setActiveCategory] = useState<CategoryType>("all")
  const [activeAlbum, setActiveAlbum] = useState<number | null>(null)
  const [viewMode, setViewMode] = useState<ViewMode>("all")
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const lastTriggerRef = useRef<HTMLElement | null>(null)

  const filteredMedia = useMemo(
    () =>
      mediaItems.filter(
        (item) =>
          (activeAlbum === null || item.albumId === activeAlbum) &&
          (activeCategory === "all" || item.category === activeCategory),
      ),
    [activeAlbum, activeCategory],
  )
  const shownMedia = filteredMedia.slice(0, visibleCount)
  const hasMore = filteredMedia.length > visibleCount
  const activeAlbumData = albums.find((album) => album.id === activeAlbum)

  const chooseCategory = (category: CategoryType) => {
    setActiveCategory(category)
    setVisibleCount(PAGE_SIZE)
  }

  // Opening an album now shows that album's media instead of jumping back to everything
  const openAlbum = (id: number) => {
    setActiveAlbum(id)
    setActiveCategory("all")
    setViewMode("all")
    setVisibleCount(PAGE_SIZE)
  }

  const clearAlbum = () => {
    setActiveAlbum(null)
    setVisibleCount(PAGE_SIZE)
  }

  const openLightbox = (id: number, trigger: HTMLElement) => {
    lastTriggerRef.current = trigger
    setSelectedMedia(id)
  }

  const closeLightbox = useCallback(() => {
    setSelectedMedia(null)
    lastTriggerRef.current?.focus()
  }, [])

  const navigateMedia = useCallback(
    (direction: "prev" | "next") => {
      if (selectedMedia === null) return
      const currentIndex = filteredMedia.findIndex((item) => item.id === selectedMedia)
      const newIndex = direction === "next"
        ? (currentIndex + 1) % filteredMedia.length
        : (currentIndex - 1 + filteredMedia.length) % filteredMedia.length
      setSelectedMedia(filteredMedia[newIndex].id)
      },
    [selectedMedia, filteredMedia],
  )

  const isLightboxOpen = selectedMedia !== null

  // Lock page scroll and move focus into the lightbox while it is open
  useEffect(() => {
    if (!isLightboxOpen) return
    document.body.style.overflow = "hidden"
    closeButtonRef.current?.focus()
    return () => {
      document.body.style.overflow = ""
    }
  }, [isLightboxOpen])

  // Keyboard: Escape closes, arrow keys move between items
  useEffect(() => {
    if (!isLightboxOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox()
      if (event.key === "ArrowRight") navigateMedia("next")
      if (event.key === "ArrowLeft") navigateMedia("prev")
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [isLightboxOpen, closeLightbox, navigateMedia])

  const currentMedia = mediaItems.find((item) => item.id === selectedMedia)

  return (
    <section className="section-y bg-background">
      <div className="site-container">
        {/* View mode and category filters use the same underline tabs as the Projects page */}
        <div className="mb-10 flex flex-col gap-5">
          <div role="group" aria-label="Choose view" className="flex gap-1 border-b border-border">
            {[
              { value: "all" as const, label: "All media", icon: Images },
              { value: "albums" as const, label: "Albums", icon: Film },
            ].map((mode) => (
              <button
                key={mode.value}
                type="button"
                aria-pressed={viewMode === mode.value}
                onClick={() => setViewMode(mode.value)}
                className={cn(
                  "-mb-px inline-flex items-center gap-2 border-b-2 px-3 py-3 text-sm transition-colors",
                  viewMode === mode.value
                    ? "border-accent-ink font-semibold text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground",
                )}
              >
                <mode.icon className="h-4 w-4" aria-hidden="true" />
                {mode.label}
              </button>
            ))}
          </div>

          {viewMode === "all" && (
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div
                role="group"
                aria-label="Filter by category"
                className="-mx-1 flex gap-1 overflow-x-auto px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {categories.map((cat) => (
                  <button
                    key={cat.value}
                    type="button"
                    aria-pressed={activeCategory === cat.value}
                    onClick={() => chooseCategory(cat.value)}
                    className={cn(
                      "shrink-0 rounded-full px-4 py-2 text-sm transition-colors",
                      activeCategory === cat.value
                        ? "bg-primary font-semibold text-primary-foreground"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground",
                    )}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
              <p className="shrink-0 text-sm text-muted-foreground" aria-live="polite">
                {filteredMedia.length} {filteredMedia.length === 1 ? "item" : "items"}
              </p>
            </div>
          )}

          {viewMode === "all" && activeAlbumData && (
            <div className="flex flex-wrap items-center gap-3 rounded-md border border-border bg-card px-4 py-3 text-sm">
              <Film className="h-4 w-4 text-accent-ink" aria-hidden="true" />
              <span className="text-muted-foreground">
                Album: <span className="font-semibold text-foreground">{activeAlbumData.name}</span>
              </span>
              <button
                type="button"
                onClick={clearAlbum}
                className="ml-auto inline-flex items-center gap-1.5 font-medium text-foreground underline underline-offset-4 hover:text-accent-ink"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                Show all media
              </button>
            </div>
          )}
        </div>

        {/* Albums View */}
        {viewMode === "albums" && (
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {albums.map((album) => (
              <li key={album.id}>
                <button
                  type="button"
                  className="group relative block aspect-[4/3] w-full overflow-hidden rounded-md bg-muted text-left"
                  onClick={() => openAlbum(album.id)}
                >
                  <Image
                    src={album.cover.src}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/15 to-transparent" />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                    <span>
                      <span className="block font-display text-2xl text-white">{album.name}</span>
                      <span className="mt-1 block text-sm text-white/75">{albumCount(album.id)} items</span>
                    </span>
                    <span className="rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm transition-colors group-hover:bg-crimson group-hover:text-crimson-foreground">
                      Open album
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}

        {/* Media Grid */}
        {viewMode === "all" && (
          <>
            {shownMedia.length === 0 ? (
              <div className="rounded-lg border border-dashed border-border px-6 py-20 text-center">
                <p className="font-display text-2xl text-foreground">Nothing here yet.</p>
                <p className="mt-2 text-sm text-muted-foreground">Try another category.</p>
              </div>
            ) : (
              /* Even grid: every row is full, so filtering never leaves holes the way masonry columns did */
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {shownMedia.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={(event) => openLightbox(item.id, event.currentTarget)}
                      aria-label={`${item.video ? "Play video" : "View photo"}: ${item.title}`}
                      className="group relative block w-full overflow-hidden rounded-md bg-muted text-left"
                    >
                      <span className="relative block aspect-[4/3] w-full">
                        <Image
                          src={item.image}
                          alt=""
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                      </span>

                      {/* Video Play Icon */}
                      {item.video && (
                        <span className="absolute inset-0 flex items-center justify-center">
                          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-crimson text-crimson-foreground shadow-lg transition-transform duration-300 group-hover:scale-110">
                            <Play className="ml-0.5 h-5 w-5" aria-hidden="true" />
                          </span>
                        </span>
                      )}

                      {/* Caption: always visible so touch users get it too */}
                      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/90 via-foreground/40 to-transparent p-5 pt-12">
                        <span className="block text-sm font-semibold text-accent">
                          {categoryLabel(item.category)}
                          {item.video ? " video" : ""}
                          {item.date ? `, ${item.date}` : ""}
                        </span>
                        <span className="mt-1 block font-display text-lg leading-snug text-white">{item.title}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}

            {/* Load More Button */}
            {hasMore && (
              <div className="mt-12 text-center md:mt-16">
                <button
                  type="button"
                  onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                  className="btn border border-foreground/20 text-foreground hover:border-foreground"
                >
                  Show more
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Lightbox */}
      {isLightboxOpen && currentMedia && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentMedia.title}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-foreground/95 backdrop-blur-sm"
          onClick={closeLightbox}
        >
          {/* Close Button */}
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeLightbox}
            className="absolute right-4 top-4 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-crimson hover:text-crimson-foreground sm:right-8 sm:top-8"
            aria-label="Close"
          >
            <X className="h-6 w-6" aria-hidden="true" />
          </button>

          {/* Navigation */}
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); navigateMedia("prev") }}
            className="absolute left-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-8 sm:h-14 sm:w-14"
            aria-label="Previous"
          >
            <ChevronLeft className="h-6 w-6" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); navigateMedia("next") }}
            className="absolute right-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-8 sm:h-14 sm:w-14"
            aria-label="Next"
          >
            <ChevronRight className="h-6 w-6" aria-hidden="true" />
          </button>

          {/* Media Content */}
          <div className="mx-4 w-full max-w-5xl sm:mx-20" onClick={(e) => e.stopPropagation()}>
            <div className="relative mx-auto w-fit max-w-full overflow-hidden rounded-md ring-1 ring-white/10">
              {currentMedia.video ? (
                // Phone clips are vertical, so the frame is portrait. Native controls: play, pause, seek, volume,
                // fullscreen. key= remounts the player when moving to another clip, so the old one stops.
                <div className="relative mx-auto aspect-[9/16] h-[70vh] max-h-[calc(100vh-14rem)] max-w-full bg-black">
                  <video
                    key={currentMedia.video.src}
                    src={currentMedia.video.src}
                    poster={currentMedia.video.poster}
                    controls
                    autoPlay
                    playsInline
                    preload="metadata"
                    aria-label={currentMedia.video.title}
                    className="absolute inset-0 h-full w-full object-contain"
                  >
                    Your browser cannot play this video. <a href={currentMedia.video.src}>Download it</a> instead.
                  </video>
                </div>
              ) : (
                <div className="flex max-h-[72vh] w-full justify-center bg-black/40">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={currentMedia.image}
                    alt={currentMedia.alt}
                    className="max-h-[72vh] w-auto object-contain"
                    draggable={false}
                  />
                </div>
              )}
            </div>

            <div className="mt-6 px-4 text-center">
              <p className="text-sm font-semibold text-accent">
                {categoryLabel(currentMedia.category)}
                {currentMedia.date ? `, ${currentMedia.date}` : ""}
              </p>
              <h2 className="mt-2 font-display text-2xl leading-tight text-white sm:text-3xl">{currentMedia.title}</h2>
              <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-white/75">{currentMedia.description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
