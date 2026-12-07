import { partners } from "@/content/partners";
import { archive } from "@/content/seasons";
import type { Award, EventResult } from "@/content/types";
import { Charm } from "@/components/ui/Charm";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Icon } from "@/components/ui/Icon";

const fmt = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
const day = (d: string | null) => (d ? fmt.format(new Date(`${d}T00:00:00Z`)) : null);
const ordinal = (n: number) => {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return `${n}${s[(v - 20) % 10] ?? s[v] ?? s[0]}`;
};
const record = (r: EventResult) => `${r.wins}–${r.losses}${r.ties ? `–${r.ties}` : ""}`;
/** "2025–26" → its game name, when the season archive knows it. */
const gameFor = (label: string) => archive.find((s) => s.label === label)?.game ?? null;

type EventGroup = { event: string; date: string | null; source: string | null; awards: { a: Award; n: number }[] };

function groupAwards(list: Award[]): EventGroup[] {
  const groups: EventGroup[] = [];
  for (const a of list) {
    let g = groups.find((x) => x.event === a.event);
    if (!g) {
      g = { event: a.event ?? "Event", date: a.date, source: a.source, awards: [] };
      groups.push(g);
    }
    // Several Dean's List nominations at one event read as one line, counted.
    const same = g.awards.find((x) => x.a.individual && a.individual && x.a.award === a.award);
    if (same) same.n += 1;
    else g.awards.push({ a, n: 1 });
  }
  return groups;
}

function Season({ season }: { season: string }) {
  const awards = partners.awards.filter((a) => a.season === season);
  const manual = partners.accomplishments.filter((a) => a.season === season);
  const results = partners.results.filter((r) => r.season === season);
  const champs = results.filter((r) => r.championship);
  const others = results.filter((r) => !r.championship && !awards.some((a) => a.event === r.event));
  const game = gameFor(season);

  return (
    <li className="grid gap-x-12 gap-y-6 border-t-2 border-ink py-10 md:grid-cols-[minmax(0,19rem)_1fr] md:py-14">
      <div>
        <h3 className="t-num text-[clamp(1.75rem,2.6vw,2.25rem)] leading-none">{season}</h3>
        {game ? <p className="t-label mt-2 text-ink-muted">{game}</p> : null}
      </div>

      <div className="space-y-9">
        {manual.map((m) => (
          <div key={m.achievement}>
            <h4 className="t-sub">{m.achievement}</h4>
            {m.event ? <p className="caption mt-1 text-ink-muted">{m.event}</p> : null}
          </div>
        ))}

        {champs.map((r) => (
          <div key={r.id} className="relative pl-6">
            <span aria-hidden="true" className="absolute left-0 top-[0.55em] h-3 w-3 rotate-45 bg-spark" />
            <h4 className="t-sub">{r.event.replace(" - ", ", ")}</h4>
            <p className="mt-1.5">
              Championship, {day(r.date)}. Ranked <strong className="font-semibold">{ordinal(r.rank)}</strong> after
              qualification, {record(r)} record.{" "}
              <ExternalLink href={r.source} className="link-quiet">
                Event results
              </ExternalLink>
            </p>
          </div>
        ))}

        {groupAwards(awards).map((g) => (
          <div key={g.event}>
            <ul className="space-y-1">
              {g.awards.map(({ a, n }) => (
                <li key={a.id} className="t-sub">
                  {a.award}
                  {a.placement || a.individual ? (
                    <span className="ml-2 font-sans text-base font-normal tracking-normal text-ink-muted">
                      {a.placement ?? (n > 1 ? `${n} team members` : "a team member")}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
            <p className="caption mt-2 text-ink-muted">
              {g.event}, {day(g.date)}.{" "}
              {g.source ? (
                <ExternalLink href={g.source} className="link-quiet">
                  Event results
                </ExternalLink>
              ) : null}
            </p>
          </div>
        ))}

        {!awards.length && !manual.length ? (
          <p className="text-ink-muted">No judged awards recorded for this season.</p>
        ) : null}

        {others.length ? (
          <div>
            <h4 className="t-label text-ink-muted">League play</h4>
            <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5 text-[0.9375rem]">
              {others.map((r) => (
                <li key={r.id}>
                  <ExternalLink href={r.source} className="group inline-flex items-baseline gap-1.5">
                    <span className="underline decoration-ink/20 underline-offset-4 group-hover:decoration-ink">
                      {r.event.replace(/^(IL )?Chicago (City |North )?/, "")}
                    </span>
                    <span className="text-ink-muted">{ordinal(r.rank)}</span>
                  </ExternalLink>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </li>
  );
}

/** The team's competition record, season by season, newest first. */
export function RecordSection() {
  const { awards, accomplishments, results } = partners;
  const seasons = [...new Set([...results, ...awards, ...accomplishments].map((x) => x.season))].sort().reverse();
  if (!seasons.length) return null;
  const recent = seasons.slice(0, 2);
  const earlier = seasons.slice(2);

  return (
    <section id="record" aria-labelledby="record-title" className="relative bg-surface-raised py-24 md:py-32">
      <div className="shell">
        <header className="relative grid gap-6 md:grid-cols-12 md:items-end">
          <h2 id="record-title" className="t-section md:col-span-7">
            On the record
          </h2>
          <p className="t-lead max-w-[26rem] text-ink-muted md:col-span-5 md:pb-1">
            Awards and championship results from every season the RoboTitans have competed, as recorded on FTCScout.
          </p>
          <Charm name="trophy" width={92} rotate={-8} motion="lift" className="-top-6 left-[46%] hidden md:block" />
        </header>

        <ol className="mt-14">
          {recent.map((s) => (
            <Season key={s} season={s} />
          ))}
        </ol>

        {earlier.length ? (
          <details className="ledger group border-t-2 border-ink">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-8 [&::-webkit-details-marker]:hidden">
              <span className="t-sub">
                Earlier seasons{" "}
                <span className="t-num ml-1 text-base text-ink-muted">
                  {earlier[earlier.length - 1]} to {earlier[0]}
                </span>
              </span>
              <span className="inline-flex h-12 items-center gap-2 rounded-full border border-ink/25 px-5 text-[0.9375rem] font-semibold transition-colors group-hover:bg-ink group-hover:text-on-brand">
                <span className="group-open:hidden">Show</span>
                <span className="hidden group-open:inline">Hide</span>
                <Icon name="arrow-down" size={16} className="transition-transform duration-300 group-open:rotate-180" />
              </span>
            </summary>
            <ol>
              {earlier.map((s) => (
                <Season key={s} season={s} />
              ))}
            </ol>
          </details>
        ) : null}
      </div>
    </section>
  );
}

/** Who we are, for partners: the mission, set as an editorial statement. */
export function PartnerSection() {
  return (
    <section id="partner" aria-labelledby="partner-title" className="bg-surface py-24 md:py-32">
      <div className="shell grid gap-10 lg:grid-cols-12">
        <h2 id="partner-title" className="t-section lg:col-span-5">
          Partner with the RoboTitans
        </h2>
        <p className="t-statement lg:col-span-7 lg:pt-2">
          {partners.mission}
        </p>
      </div>
    </section>
  );
}
