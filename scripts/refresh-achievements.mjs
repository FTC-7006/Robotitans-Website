#!/usr/bin/env node
/**
 * Refresh the team's awards in src/data/achievements.json from FTCScout.
 *
 *   npm run refresh:achievements
 *
 * The website never calls FTCScout for awards: it renders the saved JSON, so
 * the page does not depend on the API being up. Run this after an event to
 * pick up new awards, check the diff, and commit it.
 *
 * - Awards that FTCScout attaches to a person (Dean's List) are saved
 *   without the person's name: names stay off the public site.
 * - Entries with "origin": "manual" are never changed or removed.
 * - Each award is keyed by season + event + award + placement, so running
 *   the script twice never creates duplicates.
 * - It also saves each season's event results (qualification rank and
 *   win-loss-tie record) for every season that has awards or appears in
 *   src/data/seasons.json, so a season without awards still has a record.
 *
 * API: https://api.ftcscout.org/rest/v1 (no key needed).
 */
import { readFile, writeFile } from "node:fs/promises";

const TEAM = 7006;
const API = "https://api.ftcscout.org/rest/v1";
const FILE = new URL("../src/data/achievements.json", import.meta.url);

const AWARD_NAMES = {
  Inspire: "Inspire Award",
  Think: "Think Award",
  Connect: "Connect Award",
  Innovate: "Innovate Award",
  Control: "Control Award",
  Motivate: "Motivate Award",
  Design: "Design Award",
  Reach: "Reach Award",
  Sustain: "Sustain Award",
  Compass: "Compass Award",
  Promote: "Promote Award",
  JudgesChoice: "Judges' Choice Award",
  DeansListFinalist: "Dean's List Finalist",
  DeansListSemiFinalist: "Dean's List Semi-Finalist",
  DeansListWinner: "Dean's List Winner",
  Winner: "Winning Alliance",
  Finalist: "Finalist Alliance",
};

const ALLIANCE_ROLE = { 1: "Captain", 2: "First pick", 3: "Second pick" };
const ordinal = (n) => (n === 1 ? "Winner" : n === 2 ? "2nd place" : n === 3 ? "3rd place" : `${n}th place`);

async function get(path) {
  const res = await fetch(`${API}${path}`, { headers: { accept: "application/json" } });
  if (!res.ok) throw new Error(`FTCScout ${path}: HTTP ${res.status}`);
  return res.json();
}

const seasonLabel = (s) => `${s}–${String(s + 1).slice(2)}`;

function describe(a) {
  const name = AWARD_NAMES[a.type] ?? a.type.replace(/([a-z])([A-Z])/g, "$1 $2");
  const isAlliance = a.type === "Winner" || a.type === "Finalist";
  // For individual awards the placement only numbers the nominees; it is not a rank.
  const placement = a.personName ? null : isAlliance ? (ALLIANCE_ROLE[a.placement] ?? null) : ordinal(a.placement);
  return { award: name, placement, individual: Boolean(a.personName) };
}

const raw = await get(`/teams/${TEAM}/awards`);
const eventCache = new Map();
async function event(season, code) {
  const key = `${season}/${code}`;
  if (!eventCache.has(key)) eventCache.set(key, await get(`/events/${season}/${code}`).catch(() => null));
  return eventCache.get(key);
}

const fetched = [];
for (const a of raw) {
  const ev = await event(a.season, a.eventCode);
  const d = describe(a);
  fetched.push({
    id: `${a.season}-${a.eventCode}-${a.type}-${a.placement}`.toLowerCase(),
    season: seasonLabel(a.season),
    award: d.award,
    placement: d.placement,
    individual: d.individual,
    event: ev?.name ?? null,
    date: ev?.start ? String(ev.start).slice(0, 10) : null,
    source: `https://ftcscout.org/events/${a.season}/${a.eventCode}`,
    origin: "ftcscout",
  });
}

// Event results per season.
const SEASONS_FILE = new URL("../src/data/seasons.json", import.meta.url);
const archiveSeasons = JSON.parse(await readFile(SEASONS_FILE, "utf8")).archive.map((s) => s.season);
const seasons = [...new Set([...archiveSeasons, ...raw.map((a) => a.season)])].sort((a, b) => b - a);
const results = [];
for (const season of seasons) {
  const list = await get(`/teams/${TEAM}/events/${season}`).catch(() => []);
  for (const r of list) {
    // Parent events of divided championships carry no stats; the division does.
    if (!r.stats || r.stats.rank == null) continue;
    const ev = await event(season, r.eventCode);
    results.push({
      id: `${season}-${r.eventCode}`.toLowerCase(),
      season: seasonLabel(season),
      event: ev?.name ?? r.eventCode,
      eventCode: r.eventCode,
      date: ev?.start ? String(ev.start).slice(0, 10) : null,
      championship: /championship/i.test(ev?.name ?? "") || /^Championship/.test(ev?.type ?? ""),
      rank: r.stats.rank,
      wins: r.stats.wins ?? 0,
      losses: r.stats.losses ?? 0,
      ties: r.stats.ties ?? 0,
      source: `https://ftcscout.org/events/${season}/${r.eventCode}`,
    });
  }
}
results.sort((x, y) => (y.date ?? "").localeCompare(x.date ?? ""));

const data = JSON.parse(await readFile(FILE, "utf8"));
const manual = (data.awards ?? []).filter((a) => a.origin === "manual");
const byId = new Map();
for (const a of [...manual, ...fetched]) if (!byId.has(a.id)) byId.set(a.id, a);
const awards = [...byId.values()].sort(
  (x, y) => (y.date ?? y.season).localeCompare(x.date ?? x.season) || x.award.localeCompare(y.award),
);

// Only touch the file when something actually changed, so scheduled runs
// don't produce empty updates.
const same = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);
if (same(data.awards, awards) && same(data.results, results)) {
  console.log(`No changes: ${awards.length} awards and ${results.length} event results are already up to date.`);
} else {
  data.awards = awards;
  data.results = results;
  data.awardsUpdated = new Date().toISOString().slice(0, 10);
  await writeFile(FILE, JSON.stringify(data, null, 2) + "\n");
  console.log(`Saved ${awards.length} awards (${fetched.length} from FTCScout, ${manual.length} manual) and ${results.length} event results.`);
}
