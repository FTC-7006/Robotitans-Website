import { contact, gmailComposeUrl, mailtoUrl } from "@/content/contact";
import { site } from "@/content/site";
import { CopyEmail } from "@/components/contact/CopyEmail";
import { Icon } from "@/components/ui/Icon";

function Social({ label, href, icon }: { label: string; href: string | null; icon: "instagram" | "github" }) {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-2 py-2 text-[0.9375rem] font-medium text-interactive"
    >
      <Icon name={icon} size={18} />
      <span className="relative">
        {label}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-current transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:scale-x-100"
        />
      </span>
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

/**
 * "Write to Us": a clean contact block on Blueprint Mist. Everything comes
 * from "contact" in src/data/site-content.json; with no email set, the
 * actions are replaced by clearly labelled placeholders.
 */
export function ContactSection() {
  const { email, subject } = contact;
  const gmail = email ? gmailComposeUrl(email, subject) : null;

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden bg-highlight text-ink">
      <div className="shell relative grid gap-14 py-24 md:py-32 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <h2 id="contact-title" className="h-display">
            Write <span className="em">to</span> Us
          </h2>
          <p className="mt-6 max-w-[30rem] text-lg leading-relaxed text-ink-muted">
            Sponsorship, mentoring, outreach, or joining the team: we read every message.
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="border-t border-brand/25 pt-8">
            <p className="caption text-ink-muted">Team email</p>
            {email ? (
              <a
                href={mailtoUrl(email, subject)}
                className="mt-2 inline-block break-all font-display text-[clamp(1.75rem,3.6vw,3rem)] leading-tight tracking-[-0.02em] underline decoration-ink/20 decoration-1 underline-offset-[0.18em] transition-colors hover:text-interactive hover:decoration-interactive"
              >
                {email}
              </a>
            ) : (
              <p className="mt-2 flex flex-wrap items-center gap-3 font-display text-[clamp(1.5rem,3vw,2.25rem)] tracking-[-0.02em] text-ink-muted">
                Our team email will be listed here soon.
              </p>
            )}

            <div className="mt-7 flex flex-wrap items-center gap-3">
              {gmail && email ? (
                <>
                  <a
                    href={gmail}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn border-brand bg-brand text-on-brand hover:border-interactive hover:bg-interactive"
                  >
                    Write in Gmail
                    <Icon name="external" size={16} />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                  <CopyEmail email={email} />
                </>
              ) : (
                <p className="text-[0.9375rem] text-ink-muted">
                  Writing in Gmail and copying the address become available once the team email is added.
                </p>
              )}
            </div>
          </div>

          <div className="mt-12 border-t border-brand/25 pt-6">
            <p className="caption text-ink-muted">Follow the team</p>
            <ul className="mt-2 flex flex-wrap gap-x-8 gap-y-1" aria-label="Social links">
              <li>
                <Social label="Instagram" href={contact.instagram} icon="instagram" />
              </li>
              <li>
                <Social label="GitHub" href={contact.github} icon="github" />
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-brand text-highlight/85">
      <div className="shell grid gap-6 py-10 md:grid-cols-3 md:items-end">
        <div>
          <p className="font-display text-2xl text-on-brand">RoboTitans</p>
          <p className="caption mt-1">FTC Team {site.teamNumber}</p>
        </div>
        <p className="caption md:text-center">{site.school}</p>
        <p className="caption md:text-right">
          FIRST® and FIRST® Tech Challenge are registered trademarks of FIRST®, which is not overseeing or endorsing this
          website.
        </p>
      </div>
    </footer>
  );
}
