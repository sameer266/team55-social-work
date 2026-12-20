import { photos } from "@/lib/media"

export type SocialProject = {
  id: string
  category: "Education" | "Environment" | "Healthcare" | "Community" | "Events" | "Support groups"
  title: string
  description: string
  image: string
  location: string
  volunteers: string
  year: string
  achievements: string[]
  /** The problem this project exists to solve. */
  challenge: string
  /** How the project works, in order. */
  approach: string[]
}

// Real Team555 campaigns, written from the team's own photos and videos. Dates come from the photos' capture dates.
// Volunteer counts are what the group photos show, rounded down.
export const socialProjects: SocialProject[] = [
  {
    id: "chapakharka-cleanup",
    category: "Environment",
    title: "Chapakharka clean-up",
    description: "Members cleared litter from the hilltop pine forest at Chapakharka and put up anti-litter signs with partner groups.",
    image: photos.chapakharkaTeamGroup.src,
    location: "Chapakharka",
    volunteers: "10+",
    year: "19 Dec 2026",
    achievements: ["Hilltop cleared of litter", "Anti-litter signs put up with partner groups", "Our latest clean-up"],
    challenge: "Picnic spots like Chapakharka draw crowds, and the litter they leave behind stays on the hillside.",
    approach: [
      "Walk the hilltop and slopes with gloves and rubbish bags",
      "Bag the litter and line the bags up for collection",
      "Put up signs asking visitors to take their waste with them",
    ],
  },
  {
    id: "environment",
    category: "Environment",
    title: "Forest clean-up drives",
    description: "Volunteers clear rubbish from forest trails around Bhaktapur, filling dozens of bags in a single day.",
    image: photos.cleanupDriveBags.src,
    location: "Forests around Bhaktapur",
    volunteers: "50+",
    year: "Feb–Jul 2026",
    achievements: ["4+ drives in 2026", "Dozens of bags filled at our biggest drive", "Trails left clean"],
    challenge: "Plastic and household waste builds up along forest trails and stays there until someone carries it out.",
    approach: [
      "Choose a trail or patch of forest that needs clearing",
      "Meet early with gloves, masks, and rubbish bags",
      "Collect, bag, and carry the waste out for disposal",
    ],
  },
  {
    id: "healthcare",
    category: "Healthcare",
    title: "Blood donation programme",
    description: "Members, friends, and neighbours give blood together at Team555 blood donation camps (रक्तदान कार्यक्रम).",
    image: photos.bloodDonationGroup.src,
    location: "Bhaktapur",
    volunteers: "40+",
    year: "2026",
    achievements: ["2 camps held in 2026", "First-time donors encouraged", "Run alongside health workers"],
    challenge: "Hospitals need a steady supply of blood, and many young people have never been asked to donate.",
    approach: [
      "Set a date and invite members, friends, and neighbours",
      "Set up the camp with health workers who take the donations",
      "Look after donors with water and rest after they give",
    ],
  },
  {
    id: "education",
    category: "Education",
    title: "Charity ride to school",
    description: "Team555 riders joined a charity ride to a hillside school, bringing supplies and spending the day with the students.",
    image: photos.charityRideStudents.src,
    location: "Rural hill school",
    volunteers: "10+ riders",
    year: "Aug 2026",
    achievements: ["Supplies handed over at the school", "A day with students and teachers", "Our first school visit"],
    challenge: "Schools in the hills often run short of basic supplies, and few people make the trip to help.",
    approach: [
      "Collect supplies before the ride",
      "Ride out to the school together",
      "Hand over supplies and spend the day with students",
    ],
  },
  {
    id: "community",
    category: "Community",
    title: "Road-safety signs",
    description: "Signs on risky bends and village paths reminding drivers that every second matters, but every life matters more.",
    image: photos.roadSafetySign2.src,
    location: "Hill roads and village paths",
    volunteers: "10+",
    year: "May 2026",
    achievements: ["Signs put up on risky bends", "Message in Nepali for local drivers", "Our first road-safety campaign"],
    challenge: "Sharp bends and fast driving on hill roads cause accidents that a simple reminder could help prevent.",
    approach: [
      "Pick bends and paths where drivers need a reminder",
      "Design a clear sign in Nepali",
      "Put the signs up and check on them afterwards",
    ],
  },
  {
    id: "environment-2",
    category: "Environment",
    title: "Tree planting",
    description: "Volunteers dig in and plant saplings by hand on wooded slopes near Bhaktapur.",
    image: photos.treePlanting.src,
    location: "Wooded slopes near Bhaktapur",
    volunteers: "10+",
    year: "Jun 2026",
    achievements: ["Saplings planted by hand", "Saplings brought up in grow bags", "Filmed by our volunteers"],
    challenge: "Bare patches on wooded slopes erode in the monsoon unless something is planted to hold the soil.",
    approach: [
      "Bring saplings and tools to the site",
      "Dig and plant each sapling by hand",
      "Water and firm the soil around the young trees",
    ],
  },
  {
    id: "environment-3",
    category: "Environment",
    title: "Anti-litter signs",
    description: "Signs hung on forest trees asking visitors to put rubbish in its place, because the environment changes when we do.",
    image: photos.antiLitterSign.src,
    location: "Forest trails",
    volunteers: "10+",
    year: "Apr 2026",
    achievements: ["Signs hung along forest trails", "Message in Nepali", "Keeps trails clean between drives"],
    challenge: "Clean-ups only last if visitors stop dropping litter in the first place.",
    approach: [
      "Design a sign with a simple message in Nepali",
      "Hang signs on trees along busy trails",
      "Check them during our next clean-up drive",
    ],
  },
  {
    id: "community-2",
    category: "Community",
    title: "Drinking water stall",
    description: "A free drinking water stall run by volunteers in a busy town square.",
    image: photos.waterDistribution.src,
    location: "Town square, Bhaktapur",
    volunteers: "10+",
    year: "Apr 2026",
    achievements: ["Free drinking water for passers-by", "Water stocked the week before", "Run by local members"],
    challenge: "On busy, hot days people out on the street often have nowhere nearby to get clean drinking water.",
    approach: [
      "Stock up on bottled water ahead of the day",
      "Set up the stall in a busy square",
      "Hand out water to anyone who needs it",
    ],
  },
  {
    id: "community-3",
    category: "Events",
    title: "Supporting live music",
    description: "Team555 was an official supporter of a live concert, with our logo on the big stage screen in front of the crowd.",
    image: photos.concertSupporter.src,
    location: "Concert stage",
    volunteers: "Team555",
    year: "Live event",
    achievements: ["Named as an event supporter", "Our logo on the main stage screen", "Team555 in front of a big crowd"],
    challenge: "Concerts bring thousands of young people together, and they are a chance to show what a youth volunteer group does.",
    approach: [
      "Partner with the organisers as a supporter",
      "Share the Team555 name and logo on stage",
      "Meet young people in the crowd who want to get involved",
    ],
  },
]
