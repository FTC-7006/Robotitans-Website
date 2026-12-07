#!/usr/bin/env node
/**
 * Content check: runs before every build (npm "prebuild") and on demand
 * with `npm run check:content`. It stops the build with a clear message
 * when the data files point at something that isn't there, so a typo can't
 * quietly drop a photo or break the outreach gallery.
 *
 * Errors (build stops): missing outreach photos, bad dates, Instagram links
 * that aren't post URLs or that name a photo that doesn't exist.
 * Warnings (build continues): approved members whose photo file is missing.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..");
const pub = path.join(root, "public");
const read = (f) => JSON.parse(readFileSync(path.join(root, "src/data", f), "utf8"));
const errors = [];
const warnings = [];

/** Case-exact check, matching how the site resolves files (Linux hosting is case-sensitive). */
function exists(src, { allowNoExt = false } = {}) {
  if (!src) return false;
  const rel = src.replace(/^\/+/, "");
  const dir = path.join(pub, path.dirname(rel));
  if (!existsSync(dir)) return false;
  const base = path.basename(rel).toLowerCase();
  return readdirSync(dir).some((n) => {
    const l = n.toLowerCase();
    return l === base || (allowNoExt && /^[^.]+$/.test(base) && l.startsWith(base + "."));
  });
}

// Outreach events
const outreach = read("outreach.json");
const files = new Set();
for (const e of outreach.events) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(e.date) || Number.isNaN(Date.parse(e.date))) {
    errors.push(`outreach.json: event "${e.id}" has an invalid date "${e.date}" (use YYYY-MM-DD).`);
  }
  if (!e.photos?.length) warnings.push(`outreach.json: event "${e.id}" has no photos, so it won't appear in the gallery.`);
  for (const p of e.photos ?? []) {
    files.add(path.basename(p.src));
    if (!exists(p.src)) errors.push(`outreach.json: event "${e.id}" photo not found: ${p.src}`);
    if (!p.alt?.trim()) errors.push(`outreach.json: photo ${p.src} needs alt text.`);
    if (!(p.width > 0 && p.height > 0)) errors.push(`outreach.json: photo ${p.src} needs width and height.`);
  }
}

// Instagram mapping
const ig = read("outreach-instagram-links.json").links ?? {};
for (const [file, url] of Object.entries(ig)) {
  if (!/^https:\/\/www\.instagram\.com\/(p|reel)\/[\w-]+\/?$/.test(url)) {
    errors.push(`outreach-instagram-links.json: "${file}" must link to a post, like https://www.instagram.com/p/XXXX/ (got ${url}).`);
  }
  if (!files.has(file)) errors.push(`outreach-instagram-links.json: "${file}" isn't a photo used in outreach.json (check the filename).`);
}

// Members
for (const m of read("members.json").members) {
  if (m.approved && m.photo && !exists(m.photo, { allowNoExt: true })) {
    const inCoaches = exists(`/assets/team/coaches/${path.basename(m.photo)}`, { allowNoExt: true });
    if (!inCoaches) warnings.push(`members.json: photo for ${m.firstName} not found: ${m.photo}`);
  }
}

for (const w of warnings) console.warn(`  warning  ${w}`);
for (const e of errors) console.error(`  error    ${e}`);
if (errors.length) {
  console.error(`\nContent check failed: ${errors.length} error(s). Fix the data files above and build again.`);
  process.exit(1);
}
console.log(`Content check passed (${outreach.events.length} outreach events, ${Object.keys(ig).length} Instagram links${warnings.length ? `, ${warnings.length} warning(s)` : ""}).`);
