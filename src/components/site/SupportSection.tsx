import Image from "next/image";
import { partners } from "@/content/partners";
import { Charm } from "@/components/ui/Charm";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Icon } from "@/components/ui/Icon";

/** Three ways to help, as editorial rows rather than three equal cards. */
function Lanes() {
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <h2 id="support-title" className="lg:col-span-4">
        <span className="h-section block">Ways to</span>
        <span className="h-section em block">partner</span>
      </h2>
      <ol className="lg:col-span-8">
        {partners.lanes.map((l) => (
          <li
            key={l.kind}
            className="group grid gap-x-8 gap-y-2 border-t border-ink/20 py-8 transition-colors last:border-b sm:grid-cols-[11rem_1fr]"
          >
            <p className="font-display text-[clamp(1.75rem,2.6vw,2.25rem)] leading-none tracking-[-0.02em] transition-[translate] duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1.5">
              {l.kind}
            </p>
            <div>
              <p className="text-lg leading-relaxed">{l.provides}</p>
              <p className="mt-2 leading-relaxed text-ink-muted">{l.enables}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Sponsor logos on one quiet strip, each with its name. */
function Supporters() {
  const { sponsors } = partners;
  if (!sponsors.length) return null;
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h3 className="h-section">
          Proudly supported <span className="em">by</span>
        </h3>
        <p className="max-w-[26rem] font-display text-[1.25rem] leading-snug text-ink-muted">{partners.thankYou}</p>
      </div>
      <ul className="mt-10 grid grid-cols-1 border-y border-ink/15 sm:grid-cols-3" aria-label="Sponsors">
        {sponsors.map((s) => {
          const inner = (
            <>
              <span className="relative flex h-28 w-full items-center justify-center">
                {s.logo ? (
                  <Image
                    src={s.logo}
                    alt={s.name ?? "Sponsor"}
                    width={360}
                    height={160}
                    className="max-h-20 w-auto max-w-[min(70%,14rem)] object-contain transition-transform duration-500 ease-[var(--ease-spring)] group-hover:scale-105"
                  />
                ) : (
                  <span className="font-display text-2xl">{s.name}</span>
                )}
              </span>
              {s.logo && s.name ? <span className="meta mt-4 text-ink-muted">{s.name}</span> : null}
            </>
          );
          const cls =
            "group flex flex-col items-center px-6 py-10 sm:border-l sm:border-ink/15 sm:first:border-l-0";
          return (
            <li key={s.id} className={cls}>
              {s.href ? (
                <ExternalLink href={s.href} className="flex w-full flex-col items-center">
                  {inner}
                </ExternalLink>
              ) : (
                inner
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function SupportSection() {
  return (
    <section aria-labelledby="support-title">
      <div className="bg-surface py-24 md:py-32">
        <div className="shell space-y-28">
          <Lanes />
          <Supporters />
          <div className="relative grid items-end gap-8 lg:grid-cols-12">
            <p className="lg:col-span-8">
              <span className="h-section block text-[clamp(2.75rem,6.2vw,5.75rem)]">Help build</span>
              <span className="h-section em block pl-[0.5em] text-[clamp(2.75rem,6.2vw,5.75rem)]">next season&rsquo;s robot.</span>
            </p>
            <div className="flex flex-wrap items-center gap-4 lg:col-span-4 lg:justify-end">
              <a href="#contact" className="btn border-brand bg-brand text-on-brand hover:border-interactive hover:bg-interactive">
                Become a partner
                <Icon name="arrow-right" />
              </a>
              {partners.packetHref ? (
                <a href={partners.packetHref} className="btn border-ink/40 hover:border-ink">
                  Sponsor packet (PDF)
                  <Icon name="arrow-down" />
                </a>
              ) : null}
            </div>
            <Charm name="rocket" width={96} rotate={24} motion="lift" className="-top-16 right-[8%] hidden lg:block" />
          </div>
        </div>
      </div>
    </section>
  );
}
