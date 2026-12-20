// Real Team555 photos and videos. Single source for every image on the site.
// Photos live in public/images/team/ and videos in public/videos/ (both exported from the team's Google Drive
// folder), so the site no longer depends on Drive sharing settings.

export type Photo = { src: string; alt: string }

const photo = (file: string, alt: string): Photo => ({ src: `/images/team/${file}`, alt })

export const photos = {
  // Clean-up drives
  cleanupVolunteersForest: photo("cleanup-volunteers-forest.jpg", "Two volunteers carrying full rubbish bags out of the forest"),
  cleanupGroupForest: photo("cleanup-group-forest.jpg", "Team555 volunteers with dozens of filled rubbish bags after a forest clean-up"),
  cleanupDriveBags: photo("cleanup-drive-bags.jpg", "Volunteers gathered with collected rubbish bags beside a forest path"),
  cleanupForestPath: photo("cleanup-forest-path.jpg", "Volunteers picking up litter along a forest trail"),
  treePlanting: photo("tree-planting.jpg", "Volunteers digging to plant a sapling on a wooded slope"),
  treePlanting2: photo("tree-planting-2.jpg", "A volunteer planting a sapling by hand"),
  cleanupCarryingBag: photo("cleanup-carrying-bag.jpg", "A volunteer carrying a large rubbish bag up stone steps"),
  cleanupBins: photo("cleanup-bins.jpg", "New waste bins set up during a clean-up campaign"),
  antiLitterSign: photo("anti-litter-sign.jpg", "A Team555 sign hung on a tree asking visitors not to litter the forest"),

  // Blood donation camps
  bloodDonationCamp: photo("blood-donation-camp.jpg", "Volunteers and donors at an outdoor blood donation camp"),
  bloodDonationGroup: photo("blood-donation-group.jpg", "Team555 members and local residents with the blood donation programme banner"),
  bloodCampBanner: photo("blood-camp-banner.jpg", "Group photo at a Team555 blood donation programme"),
  bloodDonorBanner: photo("blood-donor-banner.jpg", "A donor giving blood beneath the blood donation programme banner"),
  bloodDonor: photo("blood-donor.jpg", "A young volunteer donating blood at a community camp"),

  // Charity ride to a rural school
  charityRideSchool: photo("charity-ride-school.jpg", "Students gathered in a school yard during a Team555 charity visit"),
  charityRideStudents: photo("charity-ride-students.jpg", "Charity riders standing with students at a rural school"),
  charityRideRiders: photo("charity-ride-riders.jpg", "Charity riders greeting students at a hillside school"),

  // Community service
  waterDistribution: photo("water-distribution.jpg", "Volunteers at a drinking water stall in a town square"),
  reliefWaterSupplies: photo("relief-water-supplies.jpg", "Stacks of bottled drinking water ready for distribution"),
  roadSafetySign: photo("road-safety-sign.jpg", "A Team555 road safety sign on a bend in a hill road"),
  roadSafetySign2: photo("road-safety-sign-2.jpg", "A road safety awareness sign beside a village path"),
  communityVisit: photo("community-visit.jpg", "Volunteers with local elders outside a traditional brick house"),

  // The team
  volunteerMeeting: photo("volunteer-meeting.jpg", "Volunteers seated together at a Team555 planning meeting"),
  volunteerWorkshop: photo("volunteer-workshop.jpg", "A volunteer leading a session at a team workshop"),
  teamGroupPark: photo("team-group-park.jpg", "A large group of Team555 volunteers in a park"),
  teamGroupTent: photo("team-group-tent.jpg", "Team555 members together outside an event tent"),
  teamGroupSteps: photo("team-group-steps.jpg", "Team555 volunteers sitting together on forest steps"),
  teamFlagStatue: photo("team-flag-statue.png", "Team555 members holding the team flag in front of a statue"),
  teamNamaste: photo("team-namaste.jpg", "Team555 members greeting with a namaste"),
  trekGroupHill: photo("trek-group-hill.jpg", "Team555 members and friends on a hilltop during a group trek"),
  annapurnaBaseCamp: photo("annapurna-base-camp.jpg", "A member holding the Team555 flag at the Annapurna Base Camp sign"),
  thorongLaFlag: photo("thorong-la-flag.jpg", "The Team555 flag among prayer flags at Thorong La pass"),

  // More from the 2026 campaigns (gallery)
  cleanupBagsPit: photo("cleanup-bags-pit.jpg", "Full rubbish bags piled up after clearing a dumping spot"),
  bloodBankDonor: photo("blood-bank-donor.jpg", "A member giving blood at a blood bank"),
  bloodDonationBanner: photo("blood-donation-banner.jpg", "The Team555 blood donation programme banner"),
  bloodDonor2: photo("blood-donor-2.jpg", "A donor giving a thumbs up while donating blood at the camp"),
  bloodDonor3: photo("blood-donor-3.jpg", "A young donor resting while giving blood at the camp"),
  waterStallBanner: photo("water-stall-banner.jpg", "A volunteer holding the banner for the free drinking water stall"),
  charityRideRider: photo("charity-ride-rider.jpg", "A rider with his motorbike on a mountain road during the charity ride"),
  charityRideBanner: photo("charity-ride-banner.jpg", "The charity ride banner at the school, with supplies ready to hand over"),
  teamFlagCape: photo("team-flag-cape.jpg", "A volunteer wearing the Team555 flag as a cape after a clean-up"),
  teamFlagForest: photo("team-flag-forest.jpg", "A member waving the Team555 flag in a forest clearing"),
  teamFlagMonastery: photo("team-flag-monastery.jpg", "A member holding up the Team555 flag in front of a monastery with prayer flags"),
  teamCertificate: photo("team-certificate.jpg", "Team555 members holding the team flag and a framed certificate"),
  teamLineup: photo("team-lineup.jpg", "Team555 members standing in a line in a courtyard"),
  concertSupporter: photo("concert-supporter-screen.jpg", "The Team555 logo on a concert stage screen, captioned Supported by"),
  trekMountainLake: photo("trek-annapurna-lake.jpg", "A member in a Team555 shirt beside prayer flags at a mountain lake"),
  hikeGroup: photo("hike-group.jpg", "A large group of members and friends on a hilltop during the August hike"),
  hikeGroupSelfie: photo("hike-group-selfie.jpg", "A group selfie with members and friends on the August hike"),
  hikeBuddhaStatue: photo("hike-buddha-statue.jpg", "A golden Buddha statue seen on the August hike"),
  hikeMistyRoad: photo("hike-misty-road.jpg", "A hiker looking out over misty hills on the August hike"),

  // Chapakharka clean-up, 19 Dec 2026
  chapakharkaTeamGroup: photo("chapakharka-team-group.jpg", "Four Team555 members giving a thumbs up on the hilltop at Chapakharka"),
  chapakharkaTeamSitting: photo("chapakharka-team-sitting.jpg", "Team555 members resting among the pine trees at Chapakharka"),
  chapakharkaBagsCollected: photo("chapakharka-bags-collected.jpg", "Full rubbish bags lined up at Chapakharka after the clean-up"),
  chapakharkaCarryingBags: photo("chapakharka-carrying-bags.jpg", "A volunteer dragging two full rubbish bags across the hilltop at Chapakharka"),
  chapakharkaPickingUp: photo("chapakharka-picking-up.jpg", "Volunteers picking up litter on the slopes of Chapakharka"),
} satisfies Record<string, Photo>

// ---------------------------------------------------------------------------------------------------------------
// Videos
// ---------------------------------------------------------------------------------------------------------------
// The original clips were iPhone HEVC .MOV files (many 4K), which Chrome and Firefox on most Windows and Android
// devices cannot play. Each was converted to H.264 MP4 at 720p with fast start, and is served from public/videos/
// with a poster frame, so it plays in every browser with the native controls.

export type Video = {
  src: string
  poster: string
  /** Short description for the player's accessible name. */
  title: string
  /** Recording date where the file has one. */
  date?: string
}

const video = (slug: string, title: string, date?: string): Video => ({
  src: `/videos/${slug}.mp4`,
  poster: `/videos/${slug}.jpg`,
  title,
  date,
})

export const videos = {
  cleanupStreet: video("cleanup-street", "Volunteers picking up litter beside a road", "18 Jul 2026"),
  cleanupForestBags: video("cleanup-forest-bags", "Volunteers bagging rubbish in the forest", "18 Jul 2026"),
  cleanupBushes: video("cleanup-bushes", "Clearing litter out of the undergrowth", "18 Jul 2026"),
  cleanupCarrying: video("cleanup-carrying", "A volunteer carrying a full rubbish bag out of the forest", "18 Jul 2026"),
  cleanupSteps: video("cleanup-steps", "A volunteer hauling a rubbish bag up stone steps", "18 Jul 2026"),
  cleanupTrail: video("cleanup-trail", "A clean-up drive on a forest trail"),
  cleanupBins: video("cleanup-bins", "New waste bins put out during a clean-up campaign"),
  treePlantingSite: video("tree-planting-site", "Arriving at the tree planting site", "6 Jun 2026"),
  treePlantingTogether: video("tree-planting-together", "Planting a sapling together", "6 Jun 2026"),
  treePlantingSaplings: video("tree-planting-saplings", "Saplings in grow bags ready for planting", "6 Jun 2026"),
  treePlantingDigging: video("tree-planting-digging", "Digging holes for the saplings", "6 Jun 2026"),
  treePlantingHands: video("tree-planting-hands", "Planting and firming the soil by hand", "6 Jun 2026"),
  volunteerWorkshop: video("volunteer-workshop", "A volunteer workshop before a campaign"),
  flagInForest: video("flag-in-forest", "The Team555 flag in the forest"),
  hikeSlope: video("hike-slope", "The group climbing a hillside on the August hike", "8 Aug 2026"),
  hikeWalk: video("hike-walk", "Walking the trail on the August hike", "8 Aug 2026"),
  chapakharkaSign: video("chapakharka-sign", "A Don't Litter Waste sign with the Team555 logo on a pine tree at Chapakharka", "19 Dec 2026"),
  chapakharkaBags: video("chapakharka-bags", "Filling and lining up rubbish bags at Chapakharka", "19 Dec 2026"),
  chapakharkaBagging: video("chapakharka-bagging", "A volunteer bagging rubbish on the hillside at Chapakharka", "19 Dec 2026"),
} satisfies Record<string, Video>
