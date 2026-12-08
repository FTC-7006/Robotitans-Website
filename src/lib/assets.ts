import { readdirSync } from "node:fs";
import path from "node:path";
import type { Photo } from "@/content/types";

/**
 * Asset paths in src/data/*.json may point at files that have not been
 * supplied yet. Resolve them on the server at build time: a path whose file
 * exists under public/ is kept; a missing file becomes null, which the
 * components render as a labelled placeholder instead of a broken image.
 *
 * Matching is forgiving in two ways, and always returns the file's real name:
 *  - letter case ("bagel-competition-01.jpg" finds "bagel-competition-01.JPG").
 *    Windows ignores case but Linux hosting does not, so the real name matters.
 *  - a missing extension ("/assets/team/members/first-l" finds "first-l.jpg").
 *
 * Server-only: imported by content loaders, which only server components use.
 */
const IMAGE_EXT = [".jpg", ".jpeg", ".png", ".webp", ".avif", ".svg"];
const IS_PROD = process.env.NODE_ENV === "production";
const dirCache = new Map<string, string[]>();

/**
 * Folder listing. Cached only in production builds (files cannot change
 * there); in development every request reads the folder again, so images
 * added while `next dev` is running show up without a restart.
 */
function list(dir: string): string[] {
  if (IS_PROD && dirCache.has(dir)) return dirCache.get(dir)!;
  let names: string[];
  try {
    names = readdirSync(dir);
  } catch {
    names = [];
  }
  if (IS_PROD) dirCache.set(dir, names);
  return names;
}

export function resolveAsset(src: string | null | undefined): string | null {
  if (!src) return null;
  if (/^https?:\/\//.test(src)) return src;
  const rel = src.replace(/^\/+/, "");
  const dir = path.posix.dirname(rel);
  const base = path.posix.basename(rel).toLowerCase();
  const names = list(path.join(process.cwd(), "public", dir));
  const hasExt = /\.[a-z0-9]{2,5}$/i.test(base);
  const found =
    names.find((n) => n.toLowerCase() === base) ??
    (hasExt ? undefined : names.find((n) => IMAGE_EXT.some((e) => n.toLowerCase() === base + e)));
  return found ? `/${dir}/${found}` : null;
}

export function resolvePhoto<T extends Photo>(photo: T): T {
  return { ...photo, src: resolveAsset(photo.src) };
}

/** Every image in a public/ folder, e.g. listImages("/assets/outreach/featured"). */
export function listImages(dir: string): string[] {
  const rel = dir.replace(/^\/+|\/+$/g, "");
  return list(path.join(process.cwd(), "public", rel))
    .filter((n) => IMAGE_EXT.includes(path.extname(n).toLowerCase()))
    .map((n) => `/${rel}/${n}`);
}
