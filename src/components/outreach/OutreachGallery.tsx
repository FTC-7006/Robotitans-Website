"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { OutreachEvent, OutreachPhoto } from "@/content/types";
import { Icon } from "@/components/ui/Icon";

export type GalleryEvent = OutreachEvent & { dateLabel: string };
type Slide = { photo: OutreachPhoto; event: GalleryEvent };

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Outreach, Option B: a horizontal row of photos where the one in focus is
 * larger and its neighbours recede. Scroll, swipe, the arrow buttons or the
 * arrow keys move the focus; choosing a photo opens the event's story in a
 * panel from the right (a bottom sheet on phones).
 */
export function OutreachGallery({ events }: { events: GalleryEvent[] }) {
  const slides: Slide[] = events.flatMap((event) =>
    [...event.photos].sort((a, b) => Number(b.featured) - Number(a.featured)).map((photo) => ({ photo, event })),
  );
  const track = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<{ event: GalleryEvent; photo: OutreachPhoto } | null>(null);
  const total = slides.length;

  const items = () => Array.from(track.current?.querySelectorAll<HTMLElement>("[data-slide]") ?? []);

  const goTo = useCallback((i: number) => {
    const el = track.current;
    const item = el?.querySelectorAll<HTMLElement>("[data-slide]")[i];
    if (!el || !item) return;
    const left = item.offsetLeft + item.offsetWidth / 2 - el.clientWidth / 2;
    el.scrollTo({ left, behavior: reduced() ? "auto" : "smooth" });
  }, []);

  // Emphasis follows the photo nearest the centre of the row.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const mid = el.scrollLeft + el.clientWidth / 2;
      let best = 0;
      let bestD = Infinity;
      items().forEach((it, i) => {
        const c = it.offsetLeft + it.offsetWidth / 2;
        const d = Math.abs(c - mid);
        // 0 at the centre, 1 one slot away or more.
        const p = Math.min(1, d / Math.max(1, it.offsetWidth * 0.9));
        it.style.setProperty("--p", p.toFixed(3));
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      });
      setActive(best);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const map: Record<string, number> = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: total - 1 };
    if (e.key in map) {
      e.preventDefault();
      goTo(Math.max(0, Math.min(total - 1, map[e.key])));
    }
  };

  /** Open (or switch) the story panel, keeping the gallery and URL in step. */
  const openStory = useCallback(
    (event: GalleryEvent, photo: OutreachPhoto) => {
      setOpen({ event, photo });
      const el = track.current;
      const i = Array.from(el?.querySelectorAll<HTMLElement>("[data-slide]") ?? []).findIndex(
        (n) => n.dataset.src === photo.src,
      );
      if (i >= 0) goTo(i);
      if (dialog.current && !dialog.current.open) dialog.current.showModal();
      if (dialog.current) dialog.current.scrollTop = 0;
      history.replaceState(null, "", `#outreach/${event.id}`);
    },
    [goTo],
  );

  const show = (s: Slide) => openStory(s.event, s.photo);
  const close = () => dialog.current?.close();

  /** Step through photos in the open story; past either end, move to the next event. */
  const step = (dir: 1 | -1) => {
    if (!open) return;
    const { event, photo } = open;
    const at = event.photos.findIndex((p) => p.src === photo.src);
    const nextPhoto = event.photos[at + dir];
    if (nextPhoto) return openStory(event, nextPhoto);
    const e = events[events.findIndex((x) => x.id === event.id) + dir];
    if (e) openStory(e, dir === 1 ? e.photos[0] : e.photos[e.photos.length - 1]);
  };
  const stepEvent = (dir: 1 | -1) => {
    if (!open) return;
    const e = events[events.findIndex((x) => x.id === open.event.id) + dir];
    if (e) openStory(e, e.photos[0]);
  };

  // Deep links: #outreach/<event-id> opens that story (on load and on hash change).
  useEffect(() => {
    const fromHash = () => {
      const m = /^#outreach\/(.+)$/.exec(window.location.hash);
      const e = m ? events.find((x) => x.id === decodeURIComponent(m[1])) : undefined;
      if (!e) return;
      document.getElementById("outreach")?.scrollIntoView({ block: "start" });
      openStory(e, e.photos[0]);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [events, openStory]);

  // Swipe the sheet down to close it (phones only).
  const drag = useRef<{ y: number; dy: number } | null>(null);
  const grip = {
    onPointerDown: (e: React.PointerEvent) => {
      if (e.pointerType !== "touch" || window.matchMedia("(min-width: 768px)").matches) return;
      drag.current = { y: e.clientY, dy: 0 };
    },
    onPointerMove: (e: React.PointerEvent) => {
      const d = dialog.current;
      if (!drag.current || !d) return;
      drag.current.dy = Math.max(0, e.clientY - drag.current.y);
      d.style.transition = "none";
      d.style.transform = `translateY(${drag.current.dy}px)`;
    },
    onPointerUp: () => endDrag(),
    onPointerCancel: () => endDrag(),
  };
  function endDrag() {
    const d = dialog.current;
    if (!drag.current || !d) return;
    const far = drag.current.dy > 90;
    drag.current = null;
    d.style.transition = "";
    d.style.transform = "";
    if (far) close();
  }

  const arrow =
    "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-on-brand transition-[background-color,transform] duration-200 hover:bg-interactive active:scale-95 aria-disabled:pointer-events-none aria-disabled:opacity-25";
  const current = slides[active];

  return (
    <>
      <div role="region" aria-roledescription="carousel" aria-label="Outreach photos" aria-describedby="outreach-hint">
        <p id="outreach-hint" className="sr-only">
          Use the left and right arrow keys to move between photos. Press Enter on a photo to read about its event.
        </p>
        <div
          ref={track}
          tabIndex={0}
          onKeyDown={onKeyDown}
          className="no-scrollbar flex snap-x snap-mandatory items-center gap-3 overflow-x-auto overscroll-x-contain py-6 focus-visible:outline-offset-[-4px] md:gap-5"
          style={{ paddingInline: "max(1.25rem, calc(50% - 20rem))" }}
        >
          {slides.map((s, i) => {
            const ratio = s.photo.width / s.photo.height;
            return (
              <div
                key={s.photo.src}
                data-slide
                data-src={s.photo.src}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${total}: ${s.event.shortName}`}
                className="outreach-slide shrink-0 snap-center"
                style={{ ["--ratio" as string]: ratio.toFixed(4) }}
              >
                <button
                  type="button"
                  tabIndex={i === active ? 0 : -1}
                  onClick={() => show(s)}
                  className="group relative block h-full w-full overflow-hidden rounded-[1.25rem] bg-surface-alt"
                  aria-haspopup="dialog"
                >
                  <Image
                    src={s.photo.src}
                    alt={s.photo.alt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 85vw"
                    className="object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
                  />
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-ink/80 via-ink/30 to-transparent p-4 pt-16 text-left text-on-brand md:p-5 md:pt-20">
                    <span>
                      <span className="meta block text-highlight">{s.event.dateLabel}</span>
                      <span className="mt-1 block font-display text-[clamp(1.125rem,2vw,1.75rem)] leading-tight">
                        {s.event.shortName}
                      </span>
                    </span>
                    <span className="outreach-cta hidden shrink-0 sm:inline-flex items-center gap-1.5 rounded-full bg-surface px-3.5 py-2 text-sm font-semibold text-ink">
                      Read the story <Icon name="arrow-right" size={14} />
                    </span>
                  </span>
                  {s.photo.instagram ? (
                    <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink/70 text-on-brand">
                      <Icon name="instagram" size={16} />
                      <span className="sr-only">(has an Instagram post)</span>
                    </span>
                  ) : null}
                </button>
              </div>
            );
          })}
        </div>

        <div className="shell -mt-1 flex justify-center">
          <div className="flex w-full max-w-[40rem] items-center gap-3 rounded-full border border-ink/15 bg-surface-raised p-1.5 shadow-[0_12px_30px_-20px_rgb(16_27_39/0.5)]">
            <button type="button" className={arrow} aria-label="Previous photo" aria-disabled={active === 0} onClick={() => goTo(active - 1)}>
              <Icon name="arrow-left" />
            </button>
            <div className="min-w-0 flex-1 text-center">
              <p className="truncate text-[0.9375rem] font-semibold" aria-live="polite" aria-atomic="true">
                <span className="meta mr-2 text-ink-muted">
                  {String(active + 1).padStart(2, "0")}/{String(total).padStart(2, "0")}
                </span>
                {current?.event.shortName}
              </p>
              <div aria-hidden="true" className="mx-auto mt-1.5 flex max-w-[16rem] gap-1">
                {slides.map((s, i) => (
                  <span
                    key={s.photo.src}
                    className={`h-[3px] flex-1 rounded-full transition-colors duration-300 ${i === active ? "bg-spark" : "bg-ink/15"}`}
                  />
                ))}
              </div>
            </div>
            <button type="button" className={arrow} aria-label="Next photo" aria-disabled={active === total - 1} onClick={() => goTo(active + 1)}>
              <Icon name="arrow-right" />
            </button>
          </div>
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-labelledby="outreach-panel-title"
        className="outreach-panel"
        onClose={() => {
          history.replaceState(null, "", "#outreach");
          track.current?.querySelectorAll<HTMLElement>("[data-slide] button")[active]?.focus();
        }}
        onClick={(e) => {
          if (e.target === dialog.current) close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            step(e.key === "ArrowRight" ? 1 : -1);
          }
        }}
      >
        {open ? (
          <EventPanel
            event={open.event}
            photo={open.photo}
            onPick={(p) => openStory(open.event, p)}
            onClose={close}
            grip={grip}
            prev={events[events.findIndex((x) => x.id === open.event.id) - 1] ?? null}
            next={events[events.findIndex((x) => x.id === open.event.id) + 1] ?? null}
            onEvent={stepEvent}
          />
        ) : null}
      </dialog>
    </>
  );
}

function EventPanel({
  event,
  photo,
  onPick,
  onClose,
  grip,
  prev,
  next,
  onEvent,
}: {
  event: GalleryEvent;
  photo: OutreachPhoto;
  onPick: (p: OutreachPhoto) => void;
  onClose: () => void;
  grip: React.HTMLAttributes<HTMLDivElement>;
  prev: GalleryEvent | null;
  next: GalleryEvent | null;
  onEvent: (dir: 1 | -1) => void;
}) {
  const post = photo.instagram ?? event.photos.find((p) => p.instagram)?.instagram ?? null;
  const [copied, setCopied] = useState<"idle" | "done" | "failed">("idle");
  const copyLink = async () => {
    const url = `${window.location.origin}${window.location.pathname}#outreach/${event.id}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied("done");
    } catch {
      setCopied("failed");
    }
    window.setTimeout(() => setCopied("idle"), 2000);
  };
  return (
    <div className="flex min-h-full flex-col">
      <div {...grip} className="sticky top-0 z-10 touch-none bg-surface-raised/95 px-6 pb-4 pt-2 backdrop-blur-sm md:touch-auto md:px-8 md:pt-4">
        <span aria-hidden="true" className="mx-auto mb-2 block h-1.5 w-12 rounded-full bg-ink/20 md:hidden" />
        <div className="flex items-center justify-between gap-4">
        <p className="meta text-ink-muted">{event.dateLabel}</p>
        <button
          type="button"
          autoFocus
          onClick={onClose}
          className="inline-flex h-11 items-center gap-2 rounded-full border border-ink/20 px-4 text-[0.9375rem] font-semibold transition-colors hover:bg-ink hover:text-on-brand"
        >
          Close <Icon name="close" size={16} />
        </button>
        </div>
      </div>

      <div className="px-6 pb-10 md:px-8">
        <h3 id="outreach-panel-title" className="text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.02] tracking-[-0.02em]">
          {event.name}
        </h3>
        <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-[0.9375rem]">
          <dt className="meta pt-0.5 text-ink-muted">Where</dt>
          <dd>{event.location}</dd>
          <dt className="meta pt-0.5 text-ink-muted">For</dt>
          <dd>{event.audience}</dd>
        </dl>

        <div className="relative mt-7 overflow-hidden rounded-[1rem] bg-surface-alt" style={{ aspectRatio: `${photo.width} / ${photo.height}` }}>
          <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 768px) 32rem, 100vw" className="object-cover" />
        </div>
        {event.photos.length > 1 ? (
          <ul className="mt-3 flex gap-2" aria-label="More photos from this event">
            {event.photos.map((p) => (
              <li key={p.src}>
                <button
                  type="button"
                  onClick={() => onPick(p)}
                  aria-pressed={p.src === photo.src}
                  aria-label={`Show photo: ${p.alt}`}
                  className="relative block h-16 w-20 overflow-hidden rounded-lg opacity-60 ring-offset-2 ring-offset-surface-raised transition-opacity hover:opacity-100 aria-pressed:opacity-100 aria-pressed:ring-2 aria-pressed:ring-interactive"
                >
                  <Image src={p.src} alt="" fill sizes="80px" className="object-cover" />
                </button>
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-8 space-y-4 text-[1.0625rem] leading-relaxed">
          {event.description.map((para, i) => (
            <p key={i} className={i === 0 ? "font-display text-[1.3125rem] leading-[1.45]" : undefined}>
              {para}
            </p>
          ))}
        </div>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          {post ? (
            <a
              href={post}
              target="_blank"
              rel="noopener noreferrer"
              className="btn border-ink bg-ink text-on-brand hover:border-interactive hover:bg-interactive"
            >
              <Icon name="instagram" size={18} />
              See the post on Instagram
              <Icon name="external" size={16} />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ) : null}
          <button type="button" onClick={copyLink} className="btn border-ink/30 hover:border-ink">
            <Icon name={copied === "done" ? "check" : "copy"} size={16} />
            {copied === "done" ? "Link copied" : copied === "failed" ? "Copy failed" : "Copy link to this story"}
          </button>
          <span role="status" className="sr-only">
            {copied === "done" ? "Link to this story copied" : ""}
          </span>
        </div>

        <nav aria-label="Other outreach events" className="mt-12 grid grid-cols-2 gap-4 border-t border-ink/15 pt-6">
          {prev ? (
            <button type="button" onClick={() => onEvent(-1)} className="group text-left">
              <span className="meta flex items-center gap-1.5 text-ink-muted">
                <Icon name="arrow-left" size={14} /> Previous
              </span>
              <span className="mt-1 block font-display text-lg leading-tight group-hover:text-interactive">{prev.shortName}</span>
            </button>
          ) : (
            <span />
          )}
          {next ? (
            <button type="button" onClick={() => onEvent(1)} className="group text-right">
              <span className="meta flex items-center justify-end gap-1.5 text-ink-muted">
                Next <Icon name="arrow-right" size={14} />
              </span>
              <span className="mt-1 block font-display text-lg leading-tight group-hover:text-interactive">{next.shortName}</span>
            </button>
          ) : null}
        </nav>
        <p className="caption mt-6 hidden text-ink-muted md:block">The left and right arrow keys move through photos and events.</p>
      </div>
    </div>
  );
}
