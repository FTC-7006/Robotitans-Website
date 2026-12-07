import type { Resource } from "@/content/types";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Icon } from "@/components/ui/Icon";

/** CAD resources as a plain list: title, format, link. */
export function DrawingRegister({ resources, tone = "dark" }: { resources: Resource[]; tone?: "dark" | "light" }) {
  const rule = tone === "dark" ? "border-highlight/25" : "border-ink/20";
  const muted = tone === "dark" ? "text-highlight/85" : "text-ink-muted";
  if (resources.length === 0) {
    return <p className={`caption border-y py-4 ${rule} ${muted}`}>CAD files will be published here.</p>;
  }
  return (
    <ul className={`border-t ${rule}`}>
      {resources.map((r) => (
        <li key={r.id} className={`flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b py-4 ${rule}`}>
          <span>
            <span className="font-medium">{r.label}</span>
            {r.format ? <span className={`ml-3 text-[0.9375rem] ${muted}`}>{r.format}</span> : null}
          </span>
          {r.href ? (
            <ExternalLink
              href={r.href}
              className="inline-flex items-center gap-1.5 text-[0.9375rem] underline decoration-current/30 underline-offset-4 hover:decoration-current"
            >
              Open <span className="sr-only">{r.label}</span>
              <Icon name="external" size={14} />
            </ExternalLink>
          ) : (
            <span className={`caption ${muted}`}>Link to come</span>
          )}
        </li>
      ))}
    </ul>
  );
}
