import Image from "next/image";
import { site } from "@/content/site";
import { resolveAsset } from "@/lib/assets";
import { Charm } from "@/components/ui/Charm";
import { Icon } from "@/components/ui/Icon";
import { SitePhoto } from "@/components/ui/SitePhoto";

const logo = resolveAsset("/assets/brand/logo/robotitans-primary-logo.png");

/**
 * Opening spread. Two things lead: the name, set across three lines, and
 * the team photograph, laid on two offset plates like a print on a desk so
 * it reads as a feature, not a box. The photo straddles the navy/light
 * split, carrying the eye into the page.
 */
export function Hero() {
  const { photo, focalPoint } = site.hero;

  return (
    <section id="top" aria-labelledby="hero-title" className="hero-field relative isolate overflow-hidden text-on-brand">
      <div className="shell grid gap-12 pb-20 pt-28 md:pt-32 lg:grid-cols-12 lg:gap-6 lg:pb-24 lg:pt-36">
        <div className="relative z-10 lg:col-span-5 lg:pb-48">
          <p className="hero-rise flex items-center gap-3">
            {logo ? <Image src={logo} alt="" width={500} height={499} preload className="h-12 w-12" sizes="48px" /> : null}
            <span className="meta text-highlight">
              FIRST Tech Challenge
              <span className="mt-0.5 block font-[family-name:var(--font-accent)] text-[1.375rem] font-extrabold normal-case leading-none tracking-[-0.02em] text-on-brand">
                Team {site.teamNumber}
              </span>
            </span>
          </p>

          <h1 id="hero-title" aria-label="The RoboTitans" className="hero-rise mt-8" style={{ animationDelay: "80ms" }}>
            <span aria-hidden="true" className="em block text-[clamp(2.25rem,4vw,3.5rem)] leading-none text-highlight">
              The
            </span>
            <span
              aria-hidden="true"
              className="block font-display text-[clamp(4.5rem,11vw,9.5rem)] font-light leading-[0.8] tracking-[-0.045em]"
            >
              Robo
              <span className="block pl-[0.42em]">Titans</span>
            </span>
          </h1>

          <p className="hero-rise mt-8 max-w-[24rem] text-lg leading-relaxed text-on-brand-muted" style={{ animationDelay: "180ms" }}>
            The student robotics team of {site.school}, Chicago.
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
          {/* Two offset plates under the print: depth from layering, not effects. */}
          <span aria-hidden="true" className="absolute -bottom-4 -left-4 right-4 top-4 rounded-[1.75rem] bg-interactive/30 md:-bottom-6 md:-left-6 lg:rounded-r-none" />
          <span aria-hidden="true" className="absolute -bottom-9 -left-9 right-9 top-9 hidden rounded-[1.75rem] border border-highlight/30 md:block lg:rounded-r-none" />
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
