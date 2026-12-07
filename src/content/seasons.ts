import data from "@/data/seasons.json";
import { resolvePhoto } from "@/lib/assets";
import type { ArchiveSeason, Photo } from "./types";

/**
 * Season archive. Edit "archive" and "archiveEnabled" in
 * src/data/seasons.json. Statistics load from FTCScout (src/lib/ftcscout.ts).
 */
export const archiveEnabled: boolean = data.archiveEnabled;

export const archive: ArchiveSeason[] = (data.archive as unknown as ArchiveSeason[]).map((s) => ({
  ...s,
  photo: resolvePhoto(s.photo as Photo),
}));
