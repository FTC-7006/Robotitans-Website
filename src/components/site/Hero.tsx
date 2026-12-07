import { site } from "@/content/site";
import { Charm } from "@/components/ui/Charm";
import { Icon } from "@/components/ui/Icon";
import { SitePhoto } from "@/components/ui/SitePhoto";


/**
 * Opening spread. Two things lead: the team's name and the team
 * photograph, laid on an offset plate like a print on a desk so it reads as
 * a feature, not a box. The photo straddles the navy/light
 * split, carrying the eye into the page.
 */
export function Hero() {
  const { photo, focalPoint } = site.hero;

  return (
    <section id="top" aria-labelledby="hero-title" className="hero-field relative isolate overflow-hidden text-on-brand">
      <div className="shell grid gap-12 pb-20 pt-28 md:pt-32 lg:grid-cols-12 lg:gap-6 lg:pb-24 lg:pt-36">
        <div className="relative z-10 lg:col-span-5 lg:pb-48">
          <h1 id="hero-title" className="t-display hero-rise">
            The RoboTitans
          </h1>
          <p className="t-lead hero-rise mt-7 max-w-[26rem] text-on-brand-muted" style={{ animationDelay: "120ms" }}>
            FIRST Tech Challenge Team <span className="t-num text-on-brand">{site.teamNumber}</span>, the student robotics
            team of {site.school}, Chicago.
          </p>
          <div className="hero-rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "240ms" }}>
            <a href="#team" className="btn btn-down border-surface bg-surface text-ink hover:border-highlight hover:bg-highlight">
              Meet the team
              <Icon name="arrow-down" />
            </a>
            <a href="#partner" className="btn border-on-brand/50 text-on-brand hover:border-on-brand hover:bg-on-brand/10">
              Support RoboTitans
              <Icon name="arrow-right" />
            </a>
          </div>
        </div>

        <div className="relative lg:col-span-7 lg:-mr-[clamp(1.25rem,4vw,3.5rem)] lg:mt-20">
          {/* One offset plate under the print: depth from layering, not effects. */}
          <span aria-hidden="true" className="absolute -bottom-4 -left-4 right-4 top-4 rounded-[1.75rem] bg-interactive/30 md:-bottom-6 md:-left-6 lg:rounded-r-none" />
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-photo-dark shadow-[0_40px_70px_-34px_rgb(16_27_39/0.75)] lg:rounded-r-none">
            <SitePhoto photo={photo} sizes="(min-width: 1024px) 62vw, 100vw" preload objectPosition={focalPoint} imgClassName="hero-settle" />
          </div>
          <Charm name="robot" width={96} rotate={-12} motion="wobble" className="-top-[5.25rem] right-[10%] w-[72px] md:-top-[7rem] md:w-[96px]" />
          <Charm name="star" width={44} rotate={14} motion="spin" className="-top-[4.5rem] right-[3%] hidden md:block" />
        </div>
      </div>

      <div id="hero-sentinel" aria-hidden="true" className="pointer-events-none absolute left-0 top-20 h-px w-px" />
    </section>
  );
}
