/**
 * Content model for the RoboTitans site.
 *
 * Values not available yet are `null` and are left out of the page (or,
 * for photos, shown as a neutral placeholder). Results and statistics come
 * from FTCScout or carry an official `source` URL.
 */

/** A photo. `src: null` renders a labeled placeholder. */
export type Photo = {
  src: string | null;
  alt: string;
  width: number;
  height: number;
  /** Shown inside the placeholder so the team knows what to supply. */
  placeholderLabel: string;
};

export type Figure = Photo & { caption: string };

/* ---------------------------------------------------------------- Site */

export type HeroConfig = {
  /** Background photograph (the whole team). */
  photo: Photo;
  /** Optional portrait crop for phones. */
  mobilePhoto?: Photo;
  /** CSS object-position for the background, e.g. "50% 35%". */
  focalPoint: string;
  mobileFocalPoint?: string;
  /**
   * Optional cut-out of the people in the photo (transparent PNG, same
   * size and crop as `photo`). When supplied, it renders above the title so
   * the title sits between the background and the team.
   */
  foreground: Photo | null;
};

export type SiteInfo = {
  teamNumber: number;
  teamName: string;
  school: string;
  hero: HeroConfig;
};

/* ---------------------------------------------------------------- Team */

export type SubteamKey = "programming" | "building" | "management" | "coaching";

export type Profile = {
  id: string;
  firstName: string;
  subteamKey: SubteamKey | null;
  /** Display label of the subteam, e.g. "Programming". */
  subteam: string;
  /** "Co-Captain", "Head Coach"…; empty for most students. */
  roleLabel: string;
  coach: boolean;
  /** Resolved path under /public. null = neutral avatar. */
  photo: string | null;
  /** Head position and size in the photo, for consistent face framing. */
  focus: { x: number; y: number; head: number } | null;
  /** The subteam's illustrated card frame, if supplied. */
  card: string | null;
  /** The question the person chose to answer, and their answer. Optional. */
  prompt: string | null;
  answer: string | null;
};

/* --------------------------------------------------------------- Robot */

export type ResourceKind = "onshape" | "grabcad" | "drive" | "github" | "step" | "pdf" | "other";

export type Resource = {
  id: string;
  label: string;
  kind: ResourceKind;
  /** null renders as a pending entry with no link. */
  href: string | null;
  format: string | null;
};

export type RobotShowcase = {
  name: string;
  /** FTCScout season number (the season's starting year), e.g. 2025. */
  season: number;
  photo: Figure;
  /** CAD renders in chronological order. */
  iterations: Figure[];
  overview: string | null;
  cad: string | null;
  programming: string | null;
  resources: Resource[];
};

/* ------------------------------------------------------------- Seasons */

/** A season-best value with its world rank, as FTCScout reports it. */
export type RankedValue = { value: number; rank: number | null; count: number | null };

export type SeasonStats = {
  /** Season-best single-match scores by phase (non-penalty). */
  matchBest: {
    totalNp: number | null;
    auto: number | null;
    teleop: number | null;
    endgame: number | null;
  };
  /** Best OPR by phase, with world rank among `count` teams. */
  opr: {
    total: RankedValue | null;
    auto: RankedValue | null;
    teleop: RankedValue | null;
    endgame: RankedValue | null;
  };
  /** Qualification ranking at each event. */
  events: {
    code: string;
    name: string;
    rank: number | null;
    wins: number;
    losses: number;
    ties: number;
  }[];
};

/** A manually entered, verified figure (fallback when FTCScout lacks it). */
export type ManualStats = Partial<{
  [K in keyof SeasonStats["matchBest"]]: { value: number; source: string };
}>;

export type ArchiveSeason = {
  /** FTCScout season number, e.g. 2024 for 2024–25. */
  season: number;
  label: string;
  game: string;
  robotName: string | null;
  photo: Photo;
  /** Set true to hide this season (e.g. no robot photo available). */
  hidden?: boolean;
  /**
   * FTCScout score field for this game's endgame (it differs per game).
   * Leave null when unknown: endgame figures then show as unavailable.
   */
  endgameField: string | null;
  manual?: ManualStats;
  resources: Resource[];
};

/* ----------------------------------------------------------- Partners */

export type Accomplishment = {
  season: string;
  /** null until the team confirms it. */
  achievement: string | null;
  event: string | null;
  /** Official result link (FIRST / FTC Events / FTCScout). */
  source: string | null;
};

export type Goal = { title: "Robot Development" | "Team Development" | "Community Outreach"; body: string; draft: boolean };

/** One award from FTCScout or entered by hand (src/data/achievements.json). */
export type Award = {
  id: string;
  season: string;
  award: string;
  /** "2nd place", "Captain"…; null when the award has no ranking. */
  placement: string | null;
  /** Awarded to a person (Dean's List); shown without their name. */
  individual: boolean;
  event: string | null;
  date: string | null;
  source: string | null;
  origin: "ftcscout" | "manual";
};

/** A team's qualification result at one event, from FTCScout. */
export type EventResult = {
  id: string;
  season: string;
  event: string;
  eventCode: string;
  date: string | null;
  championship: boolean;
  rank: number;
  wins: number;
  losses: number;
  ties: number;
  source: string;
};

export type OutreachPhoto = {
  src: string;
  alt: string;
  featured: boolean;
  width: number;
  height: number;
  /** Verified Instagram post for this photo, or null. */
  instagram: string | null;
};

export type OutreachEvent = {
  id: string;
  name: string;
  shortName: string;
  date: string;
  location: string;
  audience: string;
  description: string[];
  photos: OutreachPhoto[];
};

export type Allocation = { category: string; detail: string; share: number | null; amount: string | null };

export type PartnerLane = {
  kind: "Financial" | "In-kind" | "Mentorship";
  provides: string;
  enables: string;
  recognition: string;
  draft: boolean;
};

export type Sponsor = {
  id: string;
  name: string | null;
  /** Path under /public; SVG preferred. */
  logo: string | null;
  href: string | null;
  /** Used once tiers are switched on. */
  tier?: string;
};

export type PartnerContent = {
  mission: string;
  missionDraft: boolean;
  accomplishments: Accomplishment[];
  awards: Award[];
  results: EventResult[];
  goals: Goal[];
  allocation: Allocation[];
  lanes: PartnerLane[];
  sponsors: Sponsor[];
  thankYou: string;
  thankYouDraft: boolean;
  /** Tier names; only rendered once there are `tiersFrom` sponsors or more. */
  tiers: { id: string; name: string; amount: string | null }[];
  tiersFrom: number;
  packetHref: string | null;
};

/* ------------------------------------------------------------- Contact */

export type ContactConfig = {
  /** Official team email. null until supplied. */
  email: string | null;
  subject: string;
  instagram: string | null;
  github: string | null;
};
