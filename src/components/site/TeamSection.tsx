import { coaches, students } from "@/content/team";
import { Charm } from "@/components/ui/Charm";
import { Icon } from "@/components/ui/Icon";
import { ProfileCard } from "@/components/team/ProfileCard";
import { TeamBrowser } from "@/components/team/TeamBrowser";

const words = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty"];
const say = (n: number) => words[n] ?? String(n);
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function TeamSection() {
  const cards = Object.fromEntries(students.map((p, i) => [p.id, <ProfileCard key={p.id} profile={p} priority={i < 2} />]));

  return (
    <section id="team" aria-labelledby="team-title" className="relative overflow-hidden bg-surface pb-24 pt-24 md:pb-36 md:pt-32">

      <div className="shell relative">
        <header className="relative grid gap-6 md:grid-cols-12 md:items-end">
          <Charm name="wrench" width={72} rotate={-24} motion="bounce" drift="up" className="left-[57%] top-2 hidden lg:block" />
          <h2 id="team-title" className="h-display md:col-span-8">
            Meet the <span className="em">team</span>
          </h2>
          <p className="max-w-[28rem] text-lg leading-relaxed text-ink-muted md:col-span-4 md:pb-3">
            {cap(say(students.length))} students who build, program and run the RoboTitans
            {coaches.length ? `, and the ${say(coaches.length)} coaches who keep us on course.` : "."}
          </p>
        </header>

        <div className="mt-12 md:mt-16">
          <TeamBrowser profiles={students} cards={cards} />
        </div>

        {coaches.length ? (
          <div className="mt-28 grid gap-10 border-t border-ink/15 pt-12 md:mt-36 md:grid-cols-12">
            <div className="md:col-span-4">
              <h3 className="h-section">Our coaches</h3>
              <Charm name="clipboard-checklist" width={76} rotate={-8} motion="wobble" className="relative mt-8 hidden md:block" />
            </div>
            <ul className="grid w-full grid-cols-2 gap-3 sm:gap-5 md:col-span-8 md:max-w-[38rem] md:justify-self-end">
              {coaches.map((c) => (
                <li key={c.id}>
                  <ProfileCard profile={c} />
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <p className="mt-20 flex flex-wrap items-center gap-x-3 gap-y-1 text-lg">
          CMSA students who want to build robots with us:
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 font-semibold text-interactive underline decoration-interactive/30 underline-offset-4 hover:decoration-interactive"
          >
            write to us <Icon name="arrow-right" size={16} />
          </a>
        </p>
      </div>
    </section>
  );
}
