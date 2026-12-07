import data from "@/data/site-content.json";
import { resolvePhoto } from "@/lib/assets";
import type { Photo, SiteInfo } from "./types";

/**
 * Site identity and hero. Edit src/data/site-content.json, not this file.
 * Hero photo files live in public/assets/team/group-photos/.
 */
const hero = data.hero;

export const site: SiteInfo = {
  ...data.site,
  hero: {
    photo: resolvePhoto(hero.photo as Photo),
    mobilePhoto: hero.mobilePhoto ? resolvePhoto(hero.mobilePhoto as Photo) : undefined,
    focalPoint: hero.focalPoint,
    mobileFocalPoint: hero.mobileFocalPoint ?? undefined,
    foreground: hero.foreground ? resolvePhoto(hero.foreground as Photo) : null,
  },
};
