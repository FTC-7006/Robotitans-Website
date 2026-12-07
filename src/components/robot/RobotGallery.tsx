"use client";

import { useRef, useState } from "react";
import type { Figure } from "@/content/types";
import { Charm } from "@/components/ui/Charm";
import { Icon } from "@/components/ui/Icon";
import { SitePhoto } from "@/components/ui/SitePhoto";

/**
 * Robot retrospective gallery: the finished robot large, beside each build
 * iteration in chronological order. Any image opens in a native <dialog>
 * lightbox with arrow-key navigation.
 */
/** Each build's photo a little larger than the last: the robot growing up. */
const STEP_COLS = ["sm:grid-cols-[12rem_1fr]", "sm:grid-cols-[14.5rem_1fr]", "sm:grid-cols-[17rem_1fr]"];

export function RobotGallery({ name, photo, iterations }: { name: string; photo: Figure; iterations: Figure[] }) {
  const all = [photo, ...iterations];
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(0);

  const show = (i: number) => {
    setOpen(i);
    dialog.current?.showModal();
  };
  const step = (d: number) => setOpen((i) => (i + d + all.length) % all.length);

  return (
    <>
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <figure className="relative self-start lg:col-span-6">
          <span aria-hidden="true" className="absolute -left-3 -top-3 hidden aspect-[3/4] w-full rounded-[1.75rem] border border-highlight/20 lg:block" />
          <button
            type="button"
            onClick={() => show(0)}
            className="group relative block aspect-[3/4] w-full cursor-zoom-in overflow-hidden rounded-[1.5rem] shadow-[0_30px_60px_-30px_rgb(0_0_0/0.6)]"
            aria-label={`Enlarge photo: ${photo.caption}`}
          >
            <SitePhoto
              photo={photo}
              sizes="(min-width: 1024px) 45vw, 100vw"
              tone="forest"
              imgClassName="transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.02]"
            />
            <span className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand-deep/80 text-on-brand opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              <Icon name="expand" />
            </span>
          </button>
          <figcaption className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="meta text-highlight">Competition build</span>
            <span className="text-on-brand-muted">{photo.caption}</span>
          </figcaption>
        </figure>

        <div className="lg:col-span-6 lg:pt-24">
          <h3>
            <span className="h-sub block">How {name}</span>
            <span className="h-sub em block text-highlight">came together</span>
          </h3>
          <p className="mt-3 max-w-[30rem] leading-relaxed text-on-brand-muted">
            Each build, photographed as it stood, in the order it happened.
          </p>
          <ol className="relative mt-10 space-y-8" aria-label="Build iterations, in order">
            <span aria-hidden="true" className="absolute bottom-10 left-[0.4375rem] top-3 w-px border-l border-dashed border-highlight/40" />
            {iterations.map((f, i) => (
              <li key={i} className="relative grid grid-cols-[auto_1fr] gap-5 pl-0">
                <span aria-hidden="true" className={`relative z-10 mt-2 h-3.5 w-3.5 rounded-full border-2 ${i === iterations.length - 1 ? "border-spark bg-spark" : "border-highlight bg-brand"}`} />
                <figure className={`grid items-end gap-5 ${STEP_COLS[Math.min(i, STEP_COLS.length - 1)]}`}>
                  <button
                    type="button"
                    onClick={() => show(i + 1)}
                    className="group relative block aspect-[3/4] w-full cursor-zoom-in overflow-hidden rounded-[1rem]"
                    aria-label={`Enlarge photo: ${f.caption}`}
                  >
                    <SitePhoto
                      photo={f}
                      sizes="(min-width: 640px) 15rem, 80vw"
                      tone="forest"
                      imgClassName="transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
                    />
                  </button>
                  <figcaption className="pb-1">
                    <span className="meta block text-highlight">Build {String(i + 1).padStart(2, "0")}</span>
                    <span className="mt-1 block font-display text-[clamp(1.5rem,2.2vw,2rem)] leading-tight">{f.caption}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ol>
          <Charm name="gear" width={70} rotate={0} motion="spin" className="relative ml-auto mt-6 hidden lg:block" />
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-label={all[open].caption}
        className="m-auto h-dvh max-h-none w-full max-w-none bg-transparent p-0 text-on-brand backdrop:bg-ink/95"
        onClick={(e) => {
          // Close on clicks outside the image and controls.
          if ((e.target as HTMLElement).dataset.backdrop !== undefined) dialog.current?.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        <div data-backdrop className="flex h-full flex-col p-4 md:p-8">
          <div className="flex items-center justify-between gap-4">
            <p className="text-[0.9375rem]" aria-live="polite">
              {all[open].caption}
              <span className="meta ml-3 text-steel">
                {open + 1} / {all.length}
              </span>
            </p>
            <button
              type="button"
              autoFocus
              onClick={() => dialog.current?.close()}
              className="inline-flex h-11 w-11 items-center justify-center border border-on-brand/40 hover:bg-surface hover:text-ink"
              aria-label="Close enlarged image"
            >
              <Icon name="close" />
            </button>
          </div>
          <div data-backdrop className="relative my-4 flex-1">
            <SitePhoto photo={all[open]} sizes="100vw" imgClassName="!object-contain" />
          </div>
          <div className="flex justify-center gap-2">
            <button
              type="button"
              onClick={() => step(-1)}
              className="inline-flex h-11 w-11 items-center justify-center border border-on-brand/40 hover:bg-surface hover:text-ink"
              aria-label="Previous image"
            >
              <Icon name="arrow-left" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              className="inline-flex h-11 w-11 items-center justify-center border border-on-brand/40 hover:bg-surface hover:text-ink"
              aria-label="Next image"
            >
              <Icon name="arrow-right" />
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
