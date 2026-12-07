"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";

const links = [
  { href: "#team", label: "Team", id: "team" },
  { href: "#robot", label: "Robot", id: "robot" },
  { href: "#seasons", label: "Seasons", id: "seasons" },
  { href: "#record", label: "Awards", id: "record" },
  { href: "#outreach", label: "Outreach", id: "outreach" },
  { href: "#partner", label: "Partner", id: "partner" },
  { href: "#contact", label: "Contact", id: "contact" },
];

export function SiteNav() {
  const [compact, setCompact] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Compact once the hero has scrolled away.
  useEffect(() => {
    const sentinel = document.getElementById("hero-sentinel");
    if (!sentinel) return;
    const io = new IntersectionObserver(([entry]) => setCompact(!entry.isIntersecting), {
      rootMargin: "0px 0px 0px 0px",
    });
    io.observe(sentinel);
    return () => io.disconnect();
  }, []);

  // Mark the section currently in view.
  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => Boolean(el));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Reading progress: a thin line along the bottom of the compact bar.
  const progressRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progressRef.current?.style.setProperty("transform", `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const activeLabel = links.find((l) => l.id === active)?.label;

  const openMenu = () => dialogRef.current?.showModal();
  const closeMenu = () => dialogRef.current?.close();

  return (
    <>
      <a
        href="#main"
        className="meta fixed left-4 top-4 z-[60] -translate-y-24 bg-surface px-4 py-3 text-ink focus:translate-y-0"
      >
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,height,border-color] duration-300 ease-[var(--ease-out-expo)] ${
          compact
            ? "h-14 border-b border-highlight/15 bg-brand/95 backdrop-blur-sm"
            : "h-[4.5rem] border-b border-transparent bg-transparent"
        }`}
      >
        <nav aria-label="Main" className="shell flex h-full items-center justify-between gap-6 text-on-brand">
          <a href="#top" className="group flex items-center gap-3" aria-label="RoboTitans, FTC Team 7006, back to top">
            <Image
              src="/assets/brand/logo/robotitans-primary-logo.png"
              alt=""
              width={500}
              height={499}
              sizes="36px"
              className="h-9 w-9 transition-transform duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110"
            />
            <span className="font-display text-[1.375rem] tracking-[-0.02em]">RoboTitans</span>
            <span className={`meta text-highlight/80 ${compact && activeLabel ? "hidden lg:inline" : ""}`}>FTC 7006</span>
            {compact && activeLabel ? (
              <span className="meta rounded-full border border-highlight/30 px-2.5 py-1 text-highlight lg:hidden" aria-hidden="true">
                {activeLabel}
              </span>
            ) : null}
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={l.href}
                  aria-current={active === l.id ? "true" : undefined}
                  className="meta relative block px-3 py-2 text-on-brand/80 transition-colors hover:text-on-brand aria-[current]:text-on-brand"
                >
                  {l.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-3 -bottom-0.5 h-px bg-accent transition-transform duration-300 ease-[var(--ease-out-expo)] ${
                      active === l.id ? "scale-x-100" : "scale-x-0"
                    }`}
                    style={{ transformOrigin: "left" }}
                  />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href="#partner"
              className={`btn hidden min-h-0 border-on-brand/40 py-2 text-on-brand hover:border-on-brand hover:bg-surface hover:text-ink sm:inline-flex ${
                compact ? "" : "bg-ink/30 backdrop-blur-sm"
              }`}
            >
              Support RoboTitans
            </a>
            <button
              type="button"
              onClick={openMenu}
              className="inline-flex h-11 w-11 items-center justify-center border border-on-brand/40 text-on-brand lg:hidden"
              aria-label="Open menu"
              aria-haspopup="dialog"
            >
              <Icon name="menu" />
            </button>
          </div>
        </nav>
        <span
          ref={progressRef}
          aria-hidden="true"
          className={`absolute inset-x-0 bottom-0 h-0.5 origin-left bg-spark transition-opacity duration-300 ${compact ? "opacity-100" : "opacity-0"}`}
          style={{ transform: "scaleX(0)" }}
        />
      </header>

      <a
        href="#top"
        aria-label="Back to top"
        tabIndex={compact ? 0 : -1}
        aria-hidden={compact ? undefined : true}
        className={`fixed bottom-5 right-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-ink text-on-brand shadow-[0_12px_28px_-12px_rgb(16_27_39/0.6)] transition-[opacity,translate,background-color] duration-300 ease-[var(--ease-out-expo)] hover:bg-interactive ${
          compact ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <Icon name="arrow-down" className="rotate-180" />
      </a>

      <dialog
        ref={dialogRef}
        aria-label="Site menu"
        className="m-0 h-dvh max-h-none w-full max-w-none bg-brand p-0 text-on-brand backdrop:bg-ink/60"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) closeMenu();
        }}
      >
        <div className="shell flex h-full flex-col pb-10">
          <div className="flex h-[4.5rem] items-center justify-between">
            <span className="font-display text-xl font-bold">RoboTitans</span>
            <button
              type="button"
              onClick={closeMenu}
              className="inline-flex h-11 w-11 items-center justify-center border border-on-brand/40"
              aria-label="Close menu"
            >
              <Icon name="close" />
            </button>
          </div>
          <div className="dim-line mt-2 text-highlight" aria-hidden="true" />
          <ul className="mt-10 flex flex-col">
            {links.map((l) => (
              <li key={l.id} className="border-b border-highlight/15">
                <a
                  href={l.href}
                  className="flex items-center justify-between py-5 font-display text-4xl font-bold tracking-[-0.02em]"
                >
                  {l.label}
                  <Icon name="arrow-right" size={24} className="text-accent" />
                </a>
              </li>
            ))}
          </ul>
          <a href="#partner" className="btn mt-auto justify-center border-on-brand text-on-brand">
            Support RoboTitans
          </a>
        </div>
      </dialog>
    </>
  );
}
