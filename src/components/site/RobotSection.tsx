import { robot } from "@/content/robot";
import { archive } from "@/content/seasons";
import { RobotGallery } from "@/components/robot/RobotGallery";
import { DrawingRegister } from "@/components/robot/DrawingRegister";
import { Charm } from "@/components/ui/Charm";

export function RobotSection() {
  const season = archive.find((s) => s.season === robot.season);
  const seasonText = season ? `${season.label} ${season.game}` : `${robot.season}–${String(robot.season + 1).slice(2)}`;
  const writeups = [
    { title: "Overview", body: robot.overview },
    { title: "CAD & Mechanical", body: robot.cad },
    { title: "Programming", body: robot.programming },
  ];

  const written = writeups.filter((w) => w.body);
  const links = robot.resources.filter((r) => r.href);

  return (
    <section id="robot" aria-labelledby="robot-title" className="relative overflow-hidden bg-brand py-24 text-on-brand md:py-32">
      <div className="shell relative">
        <header className="relative mb-14 grid gap-6 md:mb-20 md:grid-cols-12 md:items-end">
          <h2 id="robot-title" className="md:col-span-7">
            <span className="meta block text-highlight">
              {seasonText} · competition robot
            </span>
            <span className="sr-only">: </span>
            <span className="mt-3 block font-display text-[clamp(5rem,16vw,13rem)] font-light leading-[0.8] tracking-[-0.05em]">
              {robot.name}
            </span>
          </h2>
          <p className="max-w-[28rem] text-lg leading-relaxed text-on-brand-muted md:col-span-5 md:justify-self-end md:pb-4">
            Last season&rsquo;s robot, looked back on: how it came together, from its first build to the machine we
            competed with.
          </p>
          <Charm name="microchip" width={76} rotate={-10} motion="spin" className="-top-4 left-[52%] hidden md:block" />
        </header>

        <RobotGallery name={robot.name} photo={robot.photo} iterations={robot.iterations} />

        {written.length ? (
          <div className="mt-20 max-w-4xl">
            {written.map((w) => (
              <article key={w.title} className="grid gap-3 border-t border-highlight/25 py-8 md:grid-cols-[14rem_1fr] md:gap-10">
                <h3 className="h-sub">{w.title}</h3>
                <p className="max-w-[65ch] leading-relaxed text-on-brand-muted">{w.body}</p>
              </article>
            ))}
          </div>
        ) : null}

        {links.length ? (
          <div className="mt-20">
            <h3 className="h-sub mb-5">CAD resources</h3>
            <DrawingRegister resources={links} />
          </div>
        ) : null}
      </div>
    </section>
  );
}
