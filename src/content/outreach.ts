import data from "@/data/outreach.json";
import links from "@/data/outreach-instagram-links.json";
import { resolveAsset } from "@/lib/assets";
import type { OutreachEvent } from "./types";

/**
 * Outreach events and their photos. Edit src/data/outreach.json; map photos
 * to verified Instagram posts in src/data/outreach-instagram-links.json.
 * Photos whose file is missing are dropped; an event with no photos left
 * is not shown in the gallery.
 */
const ig = links.links as Record<string, string>;

export const outreachLead: string = data.lead;

export const outreachEvents: OutreachEvent[] = data.events
  .map((e) => ({
    ...e,
    photos: e.photos
      .map((ph) => {
        const src = resolveAsset(ph.src);
        const file = (src ?? ph.src).split("/").pop() ?? "";
        return src
          ? { src, alt: ph.alt, featured: ph.featured, width: ph.width, height: ph.height, instagram: ig[file] ?? null }
          : null;
      })
      .filter((ph): ph is NonNullable<typeof ph> => ph !== null),
  }))
  .filter((e) => e.photos.length > 0);
