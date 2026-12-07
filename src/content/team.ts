import members from "@/data/members.json";
import framing from "@/data/member-photo-framing.json";
import { resolveAsset } from "@/lib/assets";
import type { Profile, SubteamKey } from "./types";

/**
 * Team profiles, read from src/data/members.json. Only entries with
 * "approved": true are shown. Photos live in public/assets/team/members/
 * (coaches: public/assets/team/coaches/); how each photo is cropped lives in
 * src/data/member-photo-framing.json.
 */

type MemberRecord = (typeof members.members)[number];
type Focus = { x: number; y: number; head: number };

// The programming art came with an opaque grey backdrop; the "-transparent"
// copy is the same art with only that backdrop removed (original kept).
const subteams: Record<SubteamKey, { label: string; card: string }> = {
  programming: { label: "Programming", card: "/assets/subteams/programming/programming-member-card-background-transparent.png" },
  building: { label: "Building", card: "/assets/subteams/engineering/engineering-member-card-background.png" },
  management: { label: "Management", card: "/assets/subteams/management/Management-member-card-background.png" },
  coaching: { label: "Coaching", card: "/assets/subteams/coaching/coaches-member-card-background.png" },
};

const roleLabels: Record<string, string> = {
  student: "",
  "co-captain": "Co-Captain",
  captain: "Captain",
  coach: "Head Coach",
  "assistant-coach": "Assistant Coach",
};

const isCoach = (role: string) => role === "coach" || role === "assistant-coach";

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** A photo path, falling back to the same filename in the coaches folder. */
function photoFor(m: MemberRecord): string | null {
  const direct = resolveAsset(m.photo);
  if (direct || !m.photo || !isCoach(m.role)) return direct;
  const name = m.photo.split("/").pop();
  return resolveAsset(`/assets/team/coaches/${name}`);
}

/** Answers must be words: a stray file path left in the field is ignored. */
const text = (v: string | null | undefined) => (v && !v.trim().startsWith("/") ? v.trim() : null);

const focusById = framing as unknown as Record<string, Focus | string[]>;

function toProfile(m: MemberRecord): Profile | null {
  if (!m.approved || !m.firstName) return null;
  const coach = isCoach(m.role);
  const key: SubteamKey | null = coach
    ? "coaching"
    : m.subteam && m.subteam in subteams
      ? (m.subteam as SubteamKey)
      : null;
  const id = m.id ?? slug(m.firstName);
  const focus = focusById[id];
  return {
    id,
    firstName: m.firstName,
    subteamKey: key,
    subteam: key ? subteams[key].label : "",
    roleLabel: roleLabels[m.role] ?? "",
    coach,
    photo: photoFor(m),
    focus: focus && !Array.isArray(focus) ? focus : null,
    card: key ? resolveAsset(subteams[key].card) : null,
    prompt: text(m.prompt),
    answer: text(m.answer),
  };
}

export const team: Profile[] = members.members.map(toProfile).filter((p): p is Profile => p !== null);
export const students = team.filter((p) => !p.coach);
export const coaches = team.filter((p) => p.coach);
