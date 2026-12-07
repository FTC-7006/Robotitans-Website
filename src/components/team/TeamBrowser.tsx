"use client";

import { useState } from "react";
import type { Profile, SubteamKey } from "@/content/types";

type Filter = "all" | Exclude<SubteamKey, "coaching">;

const FILTERS: { id: Filter; label: string; dot: string }[] = [
  { id: "all", label: "Everyone", dot: "bg-brand" },
  { id: "building", label: "Building", dot: "bg-building-ink" },
  { id: "programming", label: "Programming", dot: "bg-programming-ink" },
  { id: "management", label: "Management", dot: "bg-management-ink" },
];

/**
 * The student roster with subteam filters. Cards are rendered on the
 * server and passed in as `cards`, keyed by profile id, so this component
 * only decides which ones show.
 */
export function TeamBrowser({ profiles, cards }: { profiles: Profile[]; cards: Record<string, React.ReactNode> }) {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = filter === "all" ? profiles : profiles.filter((p) => p.subteamKey === filter);
  const count = (f: Filter) => (f === "all" ? profiles.length : profiles.filter((p) => p.subteamKey === f).length);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Show subteam">
        {FILTERS.filter((f) => count(f.id) > 0).map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            aria-pressed={filter === f.id}
            className="inline-flex h-11 items-center gap-2.5 rounded-full border border-ink/20 bg-surface-raised px-4 text-[0.9375rem] font-semibold transition-[background-color,border-color,color,translate] duration-200 hover:-translate-y-0.5 hover:border-ink/50 active:translate-y-0 aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:text-on-brand"
          >
            <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${f.dot} ring-2 ring-surface-raised`} />
            {f.label}
            <span className="t-label opacity-70">{count(f.id)}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {shown.length} {shown.length === 1 ? "person" : "people"}
      </p>

      <ul className="mt-10 grid grid-cols-2 gap-x-3 gap-y-4 sm:gap-x-5 sm:gap-y-6 md:grid-cols-3 xl:grid-cols-4" aria-label="Students">
        {shown.map((p, i) => (
          <li
            key={`${filter}-${p.id}`}
            className="card-in group xl:[&:nth-child(4n+2)]:translate-y-10 xl:[&:nth-child(4n+4)]:translate-y-10 md:max-xl:[&:nth-child(3n+2)]:translate-y-10"
            style={{ animationDelay: `${Math.min(i, 10) * 45}ms` }}
          >
            <div className="transition-transform duration-500 ease-[var(--ease-spring)] group-hover:-translate-y-1.5 group-hover:-rotate-[0.8deg] group-even:group-hover:rotate-[0.8deg]">
              {cards[p.id]}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
