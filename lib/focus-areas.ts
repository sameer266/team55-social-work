// The four kinds of work Team555 does. Each has its own detail page at /what-we-do/[slug].
// Written from the team's own photos and videos (all dated 2026), so every claim matches something on the site.
// Outcomes are small on purpose: the group was founded in 2024.

import {
  Bike,
  BookOpen,
  Droplets,
  HeartPulse,
  LifeBuoy,
  type LucideIcon,
  Megaphone,
  Package,
  School,
  Signpost,
  Sprout,
  Trash2,
  Trees,
  Users,
} from "lucide-react"
import type { SocialProject } from "@/lib/social-projects"
import { photos } from "@/lib/media"

export type FocusArea = {
  slug: string
  category: SocialProject["category"]
  title: string
  icon: LucideIcon
  image: string
  tagline: string
  summary: string
  /** Why this work matters: the context behind it. */
  context: string[]
  approach: { icon: LucideIcon; title: string; description: string }[]
  outcomes: { value: string; label: string }[]
}

export const focusAreas: FocusArea[] = [
  {
    slug: "education",
    category: "Education",
    title: "Support for schools",
    icon: BookOpen,
    image: photos.charityRideSchool.src,
    tagline: "A day with students, and the supplies their school was short of.",
    summary: "Charity rides that bring supplies and a day of company to students at rural schools.",
    context: [
      "Schools in Nepal's hills often run short of basic supplies, and getting help to them takes more than good intentions. It takes people willing to make the trip.",
      "In August 2026 our riders joined a charity ride to a hillside school, delivering supplies and spending the day with the students. We want to make it a regular trip.",
    ],
    approach: [
      { icon: Bike, title: "Charity rides", description: "Riders travel together to schools that are hard to reach." },
      { icon: Package, title: "School supplies", description: "Supplies collected beforehand and handed over at the school." },
      { icon: School, title: "Time with students", description: "Staying for the day, meeting students and teachers in their own yard." },
    ],
    outcomes: [
      { value: "1", label: "Charity ride to a rural school" },
      { value: "Aug 2026", label: "First school visit" },
    ],
  },
  {
    slug: "environment",
    category: "Environment",
    title: "Clean-ups and planting",
    icon: Trees,
    image: photos.cleanupGroupForest.src,
    tagline: "Clean trails and forests, looked after by the young people who use them.",
    summary: "Forest clean-up drives, anti-litter signs, and tree planting around Bhaktapur.",
    context: [
      "Plastic and household waste piles up along forest trails and roadsides around Bhaktapur, and it stays there until someone carries it out.",
      "So we carry it out. Since February 2026 volunteers have run clean-up drives in local forests, filling dozens of bags in a day, put up anti-litter signs, and planted saplings on wooded slopes.",
    ],
    approach: [
      { icon: Trash2, title: "Clean-up drives", description: "Volunteers clear rubbish from forest trails and bag it for collection." },
      { icon: Megaphone, title: "Anti-litter signs", description: "Signs on trails asking visitors to keep the forest clean." },
      { icon: Sprout, title: "Tree planting", description: "Planting saplings by hand on wooded slopes." },
    ],
    outcomes: [
      { value: "4+", label: "Clean-up drives in 2026" },
      { value: "50+", label: "Volunteers at our biggest drive" },
    ],
  },
  {
    slug: "health",
    category: "Healthcare",
    title: "Blood donation",
    icon: HeartPulse,
    image: photos.bloodDonationCamp.src,
    tagline: "A morning of your time can save someone's life.",
    summary: "Blood donation camps where members, friends, and neighbours give blood together.",
    context: [
      "Hospitals need a steady supply of blood, and supply depends on people choosing to donate. Many young people have simply never been asked.",
      "We run रक्तदान कार्यक्रम, blood donation programmes, where members and neighbours donate together alongside health workers. We held two camps in 2026.",
    ],
    approach: [
      { icon: Users, title: "Bring donors together", description: "Members invite friends, family, and neighbours to donate on the same day." },
      { icon: HeartPulse, title: "Safe donation", description: "Donations are taken by health workers at the camp." },
      { icon: Megaphone, title: "Encourage first-timers", description: "We make it easy for people who have never donated before." },
    ],
    outcomes: [
      { value: "2", label: "Blood donation camps in 2026" },
      { value: "May 2026", label: "First blood donation programme" },
    ],
  },
  {
    slug: "community-response",
    category: "Community",
    title: "Community service",
    icon: LifeBuoy,
    image: photos.roadSafetySign.src,
    tagline: "Small, practical things that make a neighbourhood safer.",
    summary: "Road-safety signs on risky bends and drinking water stalls for people out on the street.",
    context: [
      "Some of the most useful things a community group can do are simple: a sign on a dangerous bend, or clean drinking water on a busy day.",
      "In April 2026 we ran a drinking water stall in a town square, and in May we put up road-safety signs reminding drivers that every life matters more than every second.",
    ],
    approach: [
      { icon: Signpost, title: "Road-safety signs", description: "Signs on risky bends and village paths asking drivers to slow down." },
      { icon: Droplets, title: "Drinking water stalls", description: "Free drinking water for people out on the street." },
      { icon: Users, title: "Local volunteers", description: "Run by members who live in the neighbourhoods we serve." },
    ],
    outcomes: [
      { value: "May 2026", label: "First road-safety signs" },
      { value: "Apr 2026", label: "Drinking water stall" },
    ],
  },
]

export const focusAreaForCategory = (category: SocialProject["category"]) =>
  focusAreas.find((area) => area.category === category)
