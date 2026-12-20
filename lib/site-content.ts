// Single source for organisation copy, figures and contact details shown across the site.
// Change a value here and it updates on every page.

import {
  BarChart3,
  Ear,
  GraduationCap,
  HeartPulse,
  type LucideIcon,
  MapPinned,
  TrafficCone,
  Trees,
  Users,
  Workflow,
} from "lucide-react"
import { photos, type Photo } from "@/lib/media"

export const siteContact = {
  email: "hello@team555.org",
  phone: "+977 984-963-7600",
  address: "Bhaktapur, Nepal",
  /** Public profile URLs. Leave a value empty and its icon is hidden in the footer. */
  social: {
    facebook: "",
    instagram: "",
    twitter: "",
    youtube: "",
  },
}

/** The one label for the main "join" action, used by every Join CTA so visitors always see the same words. */
export const joinCtaLabel = "Volunteer with us"

export type SiteStat = {
  value: number
  suffix: string
  label: string
}

// Modest, checkable figures for a group founded in 2024. They are counted from the team's own photos
// (group sizes, dated events in 2026). Update them here as the team records real totals.
export const siteStats: SiteStat[] = [
  { value: 50, suffix: "+", label: "Active volunteers" },
  { value: 10, suffix: "+", label: "Events in 2026" },
  { value: 5, suffix: "+", label: "Clean-up drives" },
  { value: 2, suffix: "", label: "Blood donation camps" },
]

export const formatStat = (stat: SiteStat) => `${stat.value.toLocaleString()}${stat.suffix}`

export const organization = {
  founded: 2024,
  totalDistricts: 77,
  /** Where the team is based and most of its work happens today. */
  base: "Bhaktapur",
  mission:
    "To bring young Nepalis together for practical community service: cleaner forests and streets, safer roads, blood for people who need it, and support for students.",
  vision: "A Nepal where every community, however remote, has young people ready to stand beside it.",
  philosophy: "We are not waiting to grow up to change Nepal. We are changing it now.",
  whoWeAre: [
    "Team555 started in 2024 as a group of young friends in Bhaktapur who believed they didn't need to wait to make a difference. Today we call ourselves टिम ५५५ परिवार, the Team555 family.",
    "We are still new and still small. What we do is practical: forest clean-ups, blood donation camps, road-safety signs, drinking water stalls, and charity rides to schools, each one run by volunteers.",
  ],
}

export type Step = { icon: LucideIcon; title: string; description: string }

/** How every project runs, from first conversation to published results. */
export const howWeWork: Step[] = [
  {
    icon: Ear,
    title: "Listen first",
    description: "Every event starts with a real need: a littered trail, a dangerous bend in the road, a blood bank running low, a school short of supplies.",
  },
  {
    icon: Workflow,
    title: "Plan together",
    description: "Volunteers meet to plan the day, the supplies, and the permissions, and work with local residents and health workers where needed.",
  },
  {
    icon: Users,
    title: "Show up",
    description: "Members and friends turn out on the day, from forest trails and street corners to blood donation camps and hillside schools.",
  },
  {
    icon: BarChart3,
    title: "Share what changed",
    description: "We share photos and results after every event, so supporters can see exactly what was done.",
  },
]

export type Goal = {
  icon: LucideIcon
  title: string
  description: string
  /** Where we are today, using figures already published on the site. */
  progressLabel: string
  /** 0 to 1. Only set where there is a real measured fraction. */
  progress?: number
}

// Goals for a young group: each "where we are" line describes something the photos show has already happened.
export const goals: Goal[] = [
  {
    icon: Trees,
    title: "Keep forests and trails clean",
    description: "Turn clean-ups into a regular habit, with anti-litter signs that keep places clean between drives.",
    progressLabel: "Clean-up drives from February to July 2026, and anti-litter signs put up in April",
  },
  {
    icon: HeartPulse,
    title: "Make blood donation regular",
    description: "Hold blood donation camps every few months so local blood banks can count on steady donors.",
    progressLabel: "Two camps held in 2026",
  },
  {
    icon: TrafficCone,
    title: "Make dangerous roads safer",
    description: "Put up road-safety signs on risky bends and village paths, and remind drivers to slow down.",
    progressLabel: "First signs put up in May 2026",
  },
  {
    icon: GraduationCap,
    title: "Support rural schools",
    description: "Bring supplies to more schools in the hills through charity rides and donations.",
    progressLabel: "First charity ride to a rural school in August 2026",
  },
  {
    icon: MapPinned,
    title: "Grow beyond Bhaktapur",
    description: `Start volunteer groups outside ${organization.base}, one district at a time.`,
    progressLabel: `Based in ${organization.base} today`,
  },
]

export type Testimonial = {
  quote: string
  /** Who is speaking, by role. Add a real name only with the person's consent. */
  role: string
  /** The event the voice comes from. */
  event: string
  /** Matches a project category so detail pages can show a relevant voice. */
  category: "Education" | "Environment" | "Healthcare" | "Community"
}

// PLACEHOLDER VOICES: written to match the real events in the photos, attributed by role only.
// Replace each with a real quote (and a name, with consent) collected from a volunteer, donor, or teacher.
export const testimonials: Testimonial[] = [
  {
    quote:
      "I had never given blood before the camp. The team made it easy, and knowing it would reach someone who needed it made the morning worth it.",
    role: "Blood donor",
    event: "Blood donation programme, May 2026",
    category: "Healthcare",
  },
  {
    quote:
      "We filled far more bags than we expected. Seeing the trail clean at the end of the day is why I keep coming back.",
    role: "Volunteer",
    event: "Forest clean-up drive, May 2026",
    category: "Environment",
  },
  {
    quote:
      "Riding out to the school was the easy part. The students waiting for us in the yard is what stayed with me.",
    role: "Rider",
    event: "Charity ride to school, August 2026",
    category: "Education",
  },
]

export type GalleryHighlight = {
  photo: Photo
  title: string
  /** Uses the same four categories as projects and focus areas. */
  category: Testimonial["category"]
}

/** The six real photos previewed on the home page (the first is the large tile). The full set lives on /gallery. */
export const galleryHighlights: GalleryHighlight[] = [
  { photo: photos.bloodCampBanner, title: "Blood donation programme", category: "Healthcare" },
  { photo: photos.cleanupForestPath, title: "Forest clean-up", category: "Environment" },
  { photo: photos.bloodDonorBanner, title: "Donors at the camp", category: "Healthcare" },
  { photo: photos.roadSafetySign, title: "Road safety signs", category: "Community" },
  { photo: photos.cleanupGroupForest, title: "The team, 50+ strong", category: "Community" },
  { photo: photos.thorongLaFlag, title: "Our flag at Thorong La", category: "Community" },
]
