import { cacheLife } from "next/cache";
import { ftcscout } from "@/content/ftcscout";
import type { RankedValue, SeasonStats } from "@/content/types";

/**
 * FTCScout REST client (https://ftcscout.org/api). Server-only; results are
 * cached with `use cache` and revalidated every few hours, so a page view
 * never triggers a request and the API sees a handful of calls per day.
 *
 * Endpoints used:
 *   GET /teams/{n}/quick-stats?season={s}  best OPR by phase + world rank
 *   GET /teams/{n}/events/{s}              per-event ranking and score stats
 *   GET /events/{s}/{code}                 event name
 */

type Num = Record<string, number | undefined>;
type Quick = {
  tot?: { value: number; rank: number };
  auto?: { value: number; rank: number };
  dc?: { value: number; rank: number };
  eg?: { value: number; rank: number };
  count?: number;
};
type Participation = {
  eventCode: string;
  stats: null | {
    rank: number | null;
    wins: number;
    losses: number;
    ties: number;
    max?: Num;
  };
};

export type SeasonResult =
  | { ok: true; stats: SeasonStats; fetchedAt: string }
  | { ok: false; error: string };

async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(`${ftcscout.baseUrl}${path}`, {
    headers: { accept: "application/json" },
    signal: AbortSignal.timeout(ftcscout.timeoutMs),
  });
  if (!res.ok) throw new Error(`FTCScout ${res.status} for ${path}`);
  return (await res.json()) as T;
}

function ranked(q: Quick, key: "tot" | "auto" | "dc" | "eg"): RankedValue | null {
  const v = q[key];
  if (!v || typeof v.value !== "number") return null;
  return { value: v.value, rank: v.rank ?? null, count: q.count ?? null };
}

function bestOf(parts: Participation[], field: string | null): number | null {
  if (!field) return null;
  let best: number | null = null;
  for (const p of parts) {
    const v = p.stats?.max?.[field];
    if (typeof v === "number" && (best === null || v > best)) best = v;
  }
  return best;
}

/**
 * Cached fetch. Throws on failure so a transient error is never cached:
 * Next keeps serving the last good entry and retries on the next revalidation.
 */
async function fetchSeasonStats(season: number, endgameField: string | null): Promise<{ stats: SeasonStats; fetchedAt: string }> {
  "use cache";
  cacheLife({ stale: 300, revalidate: ftcscout.revalidateSeconds, expire: 60 * 60 * 24 * 7 });

  const fetchedAt = new Date().toISOString();
  const team = ftcscout.teamNumber;
  {
    const [quick, parts] = await Promise.all([
      getJson<Quick>(`/teams/${team}/quick-stats?season=${season}`),
      getJson<Participation[]>(`/teams/${team}/events/${season}`),
    ]);

    const played = parts.filter((p) => p.stats);
    const names = await Promise.all(
      played.map((p) =>
        getJson<{ name?: string }>(`/events/${season}/${p.eventCode}`)
          .then((e) => e.name ?? p.eventCode)
          .catch(() => p.eventCode),
      ),
    );

    const stats: SeasonStats = {
      matchBest: {
        totalNp: bestOf(played, "totalPointsNp"),
        auto: bestOf(played, "autoPoints"),
        teleop: bestOf(played, "dcPoints"),
        endgame: bestOf(played, endgameField),
      },
      opr: {
        total: ranked(quick, "tot"),
        auto: ranked(quick, "auto"),
        teleop: ranked(quick, "dc"),
        endgame: ranked(quick, "eg"),
      },
      events: played.map((p, i) => ({
        code: p.eventCode,
        name: names[i],
        rank: p.stats!.rank,
        wins: p.stats!.wins,
        losses: p.stats!.losses,
        ties: p.stats!.ties,
      })),
    };
    return { stats, fetchedAt };
  }
}

/** Never throws: returns cached stats, or an "unavailable" result. */
export async function getSeasonStats(season: number, endgameField: string | null): Promise<SeasonResult> {
  try {
    const { stats, fetchedAt } = await fetchSeasonStats(season, endgameField);
    return { ok: true, stats, fetchedAt };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "FTCScout unavailable" };
  }
}
