import { contact } from "@/content/contact";
import { outreachEvents, outreachLead } from "@/content/outreach";
import { OutreachGallery } from "@/components/outreach/OutreachGallery";
import { CameraCharm } from "@/components/outreach/CameraCharm";
import { Icon } from "@/components/ui/Icon";

const fmt = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

/** Outreach, told through the events themselves: photos first, stories on demand. */
export function OutreachSection() {
  if (!outreachEvents.length) return null;
  const events = outreachEvents.map((e) => ({ ...e, dateLabel: fmt.format(new Date(`${e.date}T00:00:00Z`)) }));

  return (
    <section id="outreach" aria-labelledby="outreach-title" className="relative overflow-hidden bg-surface-alt py-24 md:py-32">

      <div className="shell relative grid gap-8 md:grid-cols-12 md:items-end">
        <CameraCharm className="-top-16 right-5 w-16 md:-top-12 md:left-[44%] md:right-auto md:w-[92px]" />
        <h2 id="outreach-title" className="relative md:col-span-7">
          <span className="h-display block">Out in the</span>
          <span className="h-display em block pl-[0.8em]">community</span>
        </h2>
        <div className="md:col-span-5 md:pb-3">
          <p className="max-w-[26rem] text-lg leading-relaxed text-ink-muted">{outreachLead}</p>
          {contact.instagram ? (
            <a
              href={contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 font-semibold text-interactive underline decoration-interactive/30 underline-offset-4 hover:decoration-interactive"
            >
              <Icon name="instagram" size={18} />
              More on our Instagram
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ) : null}
        </div>
      </div>

      <div className="mt-10 md:mt-14">
        <OutreachGallery events={events} />
      </div>
    </section>
  );
}
