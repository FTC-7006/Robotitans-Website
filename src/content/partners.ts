import achievements from "@/data/achievements.json";
import data from "@/data/site-content.json";
import { resolveAsset } from "@/lib/assets";
import type { Accomplishment, Award, EventResult, PartnerContent } from "./types";

/**
 * Partner and sponsorship content. Edit src/data/site-content.json
 * ("partner") and src/data/achievements.json, not this file.
 */
const p = data.partner;

export const partners: PartnerContent = {
  ...(p as unknown as Omit<PartnerContent, "accomplishments" | "sponsors" | "awards" | "results">),
  accomplishments: (achievements.accomplishments as Accomplishment[]).filter((a) => a.achievement),
  awards: achievements.awards as Award[],
  results: (achievements.results ?? []) as EventResult[],
  sponsors: p.sponsors.map((s) => ({ id: s.id, name: s.name, href: s.href, logo: resolveAsset(s.logo) })),
};
