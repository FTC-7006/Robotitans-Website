import { archive, archiveEnabled } from "@/content/seasons";
import { ftcscout } from "@/content/ftcscout";
import { partners } from "@/content/partners";
import type { ArchiveSeason, RankedValue, SeasonStats } from "@/content/types";
import { getSeasonStats, type SeasonResult } from "@/lib/ftcscout";
import { DrawingRegister } from "@/components/robot/DrawingRegister";
import { Icon } from "@/components/ui/Icon";
import { Charm } from "@/components/ui/Charm";
import { SitePhoto } from "@/components/ui/SitePhoto";
import { ExternalLink } from "@/components/ui/ExternalLink";

const fmtInt = new Intl.NumberFormat("en-US");
const fmtDate = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "America/Chicago" });

function topPercent(v: RankedValue) {
  if (!v.rank || !v.count) return null;
  const pct = (v.rank / v.count) * 100;
  return pct < 1 ? pct.toFixed(1) : String(Math.ceil(pct));
}

function Unavailable({ label = "Not available" }: { label?: string }) {
  return <span className="caption text-ink-muted">{label}</span>;
}

function MatchScores({ season, stats }: { season: ArchiveSeason; stats: SeasonStats | null }) {
  const rows: { key: keyof SeasonStats["matchBest"]; label: string }[] = [
    { key: "totalNp", label: "Total NP" },
    { key: "auto", label: "Autonomous" },
    { key: "teleop", label: "TeleOp" },
    { key: "endgame", label: "Endgame" },
  ];
  return (
    <div>
      <h4 className="h-sub text-xl">Match scores</h4>
      <p className="caption mt-1 text-ink-muted">Season-best single match, without penalty points. Each phase is its own best.</p>
      <dl className="mt-4 grid grid-cols-2 gap-px bg-ink/12 sm:grid-cols-4">
        {rows.map((r) => {
          const live = stats?.matchBest[r.key] ?? null;
          const manual = season.manual?.[r.key];
          return (
            <div key={r.key} className="bg-surface p-4">
              <dt className="caption text-ink-muted">{r.label}</dt>
              <dd className="mt-1 font-display text-3xl font-medium tabular-nums tracking-[-0.02em]">
                {live !== null ? (
                  fmtInt.format(live)
                ) : manual ? (
                  <ExternalLink href={manual.source} className="underline decoration-ink/30">
                    {fmtInt.format(manual.value)}
                  </ExternalLink>
                ) : (
                  <Unavailable />
                )}
              </dd>
            </div>
          );
        })}
      </dl>
      <p className="caption mt-2 text-ink-muted">TeleOp includes endgame points, as FTCScout reports them.</p>
    </div>
  );
}

function OprStats({ stats }: { stats: SeasonStats | null }) {
  const rows: { key: keyof SeasonStats["opr"]; label: string }[] = [
    { key: "total", label: "Best Total OPR" },
    { key: "auto", label: "Best Autonomous OPR" },
    { key: "teleop", label: "Best TeleOp OPR" },
    { key: "endgame", label: "Best Endgame OPR" },
  ];
  const count = stats?.opr.total?.count;
  return (
    <div>
      <h4 className="h-sub text-xl">Performance (OPR)</h4>
      <p className="caption mt-1 text-ink-muted">
        Offensive Power Rating estimates the points a team adds to its alliance per match. Ranks are worldwide
        {count ? `, among ${fmtInt.format(count)} teams` : ""}.
      </p>
      <table className="mt-4 w-full border-collapse text-left">
        <caption className="sr-only">OPR by phase with worldwide rank and percentile</caption>
        <thead>
          <tr className="caption border-b border-ink/25 text-ink-muted">
            <th scope="col" className="py-2 pr-4 font-normal">Category</th>
            <th scope="col" className="py-2 pr-4 text-right font-normal">OPR</th>
            <th scope="col" className="py-2 pr-4 text-right font-normal">World rank</th>
            <th scope="col" className="py-2 text-right font-normal">Percentile</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => {
            const v = stats?.opr[r.key] ?? null;
            const pct = v ? topPercent(v) : null;
            return (
              <tr key={r.key} className="border-b border-ink/10">
                <th scope="row" className="py-3 pr-4 font-normal">{r.label}</th>
                <td className="py-3 pr-4 text-right font-display text-lg font-medium tabular-nums">
                  {v ? v.value.toFixed(1) : <Unavailable label="—" />}
                </td>
                <td className="py-3 pr-4 text-right tabular-nums">{v?.rank ? fmtInt.format(v.rank) : <Unavailable label="—" />}</td>
                <td className="py-3 text-right tabular-nums">{pct ? `Top ${pct}%` : <Unavailable label="—" />}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function EventRanks({ stats }: { stats: SeasonStats | null }) {
  return (
    <div>
      <h4 className="h-sub text-xl">Event rankings</h4>
      <p className="caption mt-1 text-ink-muted">Qualification ranking and match record at each event.</p>
      {stats && stats.events.length ? (
        <table className="mt-4 w-full border-collapse text-left">
          <caption className="sr-only">Qualification rank and record at each event</caption>
          <thead>
            <tr className="caption border-b border-ink/25 text-ink-muted">
              <th scope="col" className="py-2 pr-4 font-normal">Event</th>
              <th scope="col" className="py-2 pr-4 text-right font-normal">Rank</th>
              <th scope="col" className="py-2 text-right font-normal">W–L–T</th>
            </tr>
          </thead>
          <tbody>
            {stats.events.map((e) => (
              <tr key={e.code} className="border-b border-ink/10">
                <th scope="row" className="py-3 pr-4 font-normal">{e.name}</th>
                <td className="py-3 pr-4 text-right tabular-nums">{e.rank ?? "—"}</td>
                <td className="py-3 text-right tabular-nums">
                  {e.wins}–{e.losses}–{e.ties}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="mt-4">
          <Unavailable label="No event results available." />
        </p>
      )}
    </div>
  );
}

function LedgerRow({ season, result, open }: { season: ArchiveSeason; result: SeasonResult; open: boolean }) {
  const stats = result.ok ? result.stats : null;
  const manual = partners.accomplishments.find((a) => a.season === season.label);
  const seasonAwards = partners.awards.filter((a) => a.season === season.label && !a.individual);
  const award = seasonAwards.find((a) => a.award.startsWith("Inspire")) ?? seasonAwards[0];
  const top = manual
    ? manual
    : award
      ? { achievement: [award.award, award.placement].filter(Boolean).join(", "), event: award.event }
      : null;
  return (
    <li className="border-b-2 border-ink">
      <details className="ledger group" open={open}>
        <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 py-8 md:grid-cols-[12.5rem_minmax(0,1fr)_minmax(0,1.2fr)_auto] [&::-webkit-details-marker]:hidden">
          <span>
            <span className="block whitespace-nowrap font-[family-name:var(--font-accent)] text-[1.75rem] font-extrabold leading-none tracking-[-0.04em]">
              {season.label}
            </span>
            {season.robotName ? <span className="meta mt-1.5 block text-ink-muted">{season.game}</span> : null}
          </span>
          <span className="col-start-1 row-start-2 flex min-w-0 items-center gap-4 md:col-start-auto md:row-start-auto">
            {season.photo.src ? (
              <span className="relative block h-20 w-16 shrink-0 overflow-hidden rounded-lg transition-transform duration-500 ease-[var(--ease-spring)] group-hover:-rotate-3 group-open:hidden">
                <SitePhoto photo={season.photo} sizes="64px" tone="light" />
              </span>
            ) : null}
            <h3 className="truncate text-[2rem] tracking-[-0.02em] transition-[translate] duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1 md:text-[2.75rem]">
              {season.robotName ?? <span className="em">{season.game}</span>}
            </h3>
          </span>
          <span className="col-span-2 row-start-3 md:col-span-1 md:row-start-auto">
            {top ? (
              <span className="text-[0.9375rem]">
                <span className="font-medium">{top.achievement}</span>
                {top.event ? <span className="text-ink-muted"> · {top.event}</span> : null}
              </span>
            ) : stats?.opr.total ? (
              <span className="text-[0.9375rem]">
                <span className="font-medium tabular-nums">Best OPR {stats.opr.total.value.toFixed(1)}</span>
                {topPercent(stats.opr.total) ? (
                  <span className="text-ink-muted"> · top {topPercent(stats.opr.total)}% worldwide</span>
                ) : null}
              </span>
            ) : null}
          </span>
          <span className="col-start-2 row-span-2 row-start-1 inline-flex h-12 items-center gap-2 rounded-full border border-ink/25 px-4 text-[0.9375rem] font-semibold transition-colors group-hover:border-ink md:col-start-auto md:row-span-1 md:row-start-auto">
            <span className="group-open:hidden">Open</span>
            <span className="hidden group-open:inline">Close</span>
            <span className="sr-only"> the {season.label} season</span>
            <Icon name="arrow-down" size={16} className="transition-transform duration-300 group-open:rotate-180" />
          </span>
        </summary>

        <div className="grid gap-12 pb-12 pt-4 md:px-3 lg:grid-cols-12">
          <div className="lg:col-span-4">
            {season.photo.src ? (
              <div className="relative mb-4 aspect-[4/5] overflow-hidden rounded-[1.25rem]">
                <SitePhoto photo={season.photo} sizes="(min-width: 1024px) 30vw, 100vw" tone="light" />
              </div>
            ) : null}
            <p className="caption text-ink-muted">
              {result.ok ? (
                <>
                  Statistics from FTCScout, last updated {fmtDate.format(new Date(result.fetchedAt))} CT. Refreshed every few
                  hours, not live.
                </>
              ) : (
                <>FTCScout data is unavailable right now; figures will appear once it responds.</>
              )}{" "}
              <ExternalLink
                href={ftcscout.teamPage(ftcscout.teamNumber, season.season)}
                className="inline-flex items-center gap-1 text-ink underline decoration-ink/30 hover:decoration-ink"
              >
                View on FTCScout <Icon name="external" size={12} />
              </ExternalLink>
            </p>
          </div>
          <div className="space-y-12 lg:col-span-8">
            <MatchScores season={season} stats={stats} />
            <OprStats stats={stats} />
            <EventRanks stats={stats} />
            {season.resources.length ? (
              <div>
                <h4 className="h-sub text-xl">CAD resources</h4>
                <div className="mt-4">
                  <DrawingRegister resources={season.resources} tone="light" />
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </details>
    </li>
  );
}

export async function SeasonArchive() {
  const visible = archive.filter((s) => !s.hidden);
  if (!archiveEnabled || visible.length === 0) return null;
  const results = await Promise.all(visible.map((s) => getSeasonStats(s.season, s.endgameField)));

  return (
    <section id="seasons" aria-labelledby="seasons-title" className="relative bg-surface py-24 md:py-32">
      <div className="shell">
        <header className="relative mb-14 grid gap-6 md:grid-cols-12 md:items-end">
          <p className="order-2 max-w-[24rem] text-lg leading-relaxed text-ink-muted md:order-1 md:col-span-4 md:pb-3">
            Match scores, OPR and event rankings for each robot, pulled from FTCScout.
          </p>
          <h2 id="seasons-title" className="order-1 md:order-2 md:col-span-8 md:text-right">
            <span className="h-section block">The season</span>
            <span className="h-section em block">archive</span>
          </h2>
          <Charm name="checkered-flag" width={78} rotate={-12} motion="wobble" className="-top-10 left-[38%] hidden md:block" />
        </header>
        <ul className="border-t-2 border-ink">
          {visible.map((s, i) => (
            <LedgerRow key={s.season} season={s} result={results[i]} open={i === 0} />
          ))}
        </ul>
      </div>
    </section>
  );
}
