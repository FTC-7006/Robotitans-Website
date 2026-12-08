"use client";

import Image from "next/image";
import { useRef } from "react";

/** Where the artwork points: the nose sits up and to the right (unit vector). */
const NOSE = { x: Math.SQRT1_2, y: -Math.SQRT1_2 };
const FLIGHT = 150; // px travelled before it fades out, where there is room
const DURATION = 1700;

const at = (d: number) => `translate(${(NOSE.x * d).toFixed(1)}px, ${(NOSE.y * d).toFixed(1)}px)`;

/**
 * The rocket charm launches when hovered (mouse), tapped or pressed: a brief
 * ignition with the engine shuddering, then it accelerates away along its
 * own nose, leaving a little exhaust on the pad, and settles back onto the
 * pad. The motion runs in the artwork's own frame, so it follows the
 * direction the rocket points at any resting angle. A launch in progress
 * ignores further triggers. With reduced motion the engine glows without
 * the rocket moving.
 */
export function RocketCharm({ width = 96, rotate = 0, className = "" }: { width?: number; rotate?: number; className?: string }) {
  const body = useRef<HTMLSpanElement>(null);
  const flame = useRef<HTMLSpanElement>(null);
  const pad = useRef<HTMLSpanElement>(null);
  const busy = useRef(false);

  const launch = () => {
    const rocket = body.current;
    const glow = flame.current;
    if (busy.current || !rocket || !glow || typeof rocket.animate !== "function") return;
    busy.current = true;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Shorten the flight where the page edge is close, so the rocket has faded
    // out before it would reach the edge of the window.
    const box = rocket.getBoundingClientRect();
    const room = document.documentElement.clientWidth - box.right + box.width * 0.35;
    const flight = Math.max(70, Math.min(FLIGHT, room / NOSE.x));

    const runs: Animation[] = [];
    if (still) {
      runs.push(
        glow.animate(
          [{ opacity: 0 }, { opacity: 1, offset: 0.3 }, { opacity: 1, offset: 0.6 }, { opacity: 0 }],
          { duration: 900, easing: "ease-out" },
        ),
      );
    } else {
      const ignite = "cubic-bezier(0.55, 0, 1, 0.45)"; // slow start, accelerating
      const settle = "cubic-bezier(0.16, 1, 0.3, 1)";
      runs.push(
        rocket.animate(
          [
            { transform: "translate(0, 0)", opacity: 1, offset: 0 },
            // Ignition: the rocket sinks onto its tail and shudders.
            { transform: `${at(-2.5)} scale(0.97)`, offset: 0.05 },
            { transform: `${at(-2)} translate(0.8px, 0.6px) scale(0.965)`, offset: 0.08 },
            { transform: `${at(-2.5)} translate(-0.8px, -0.4px) scale(0.965)`, offset: 0.11 },
            { transform: `${at(-2)} translate(0.6px, -0.6px) scale(0.965)`, offset: 0.135 },
            { transform: `${at(-3)} scale(0.96)`, opacity: 1, offset: 0.155, easing: ignite },
            // Lift-off: accelerates along the nose and thins out of view.
            { transform: `${at(flight * 0.42)} scale(1)`, opacity: 1, offset: 0.36, easing: "linear" },
            { transform: `${at(flight)} scale(0.94)`, opacity: 0, offset: 0.49 },
            // Out of sight, it is brought back below the pad...
            { transform: `${at(-14)} scale(0.9)`, opacity: 0, offset: 0.62, easing: settle },
            // ...and settles back into place.
            { transform: "translate(0, 0) scale(1)", opacity: 1, offset: 1 },
          ],
          { duration: DURATION },
        ),
      );
      runs.push(
        glow.animate(
          [
            { opacity: 0, transform: "scale(0.4)" },
            { opacity: 0.85, transform: "scale(0.8)", offset: 0.07 },
            { opacity: 0.6, transform: "scale(0.7)", offset: 0.11 },
            { opacity: 1, transform: "scale(1.15)", offset: 0.155 },
            { opacity: 1, transform: "scale(1.3)", offset: 0.4 },
            { opacity: 0, transform: "scale(1.3)", offset: 0.49 },
            { opacity: 0, transform: "scale(0.4)" },
          ],
          { duration: DURATION },
        ),
      );
      // Exhaust left on the pad as the rocket leaves: three soft puffs that
      // spread backwards, away from the nose.
      pad.current?.querySelectorAll<HTMLElement>("span").forEach((puff, i) => {
        const spread = 14 + i * 7;
        const side = (i - 1) * 7;
        runs.push(
          puff.animate(
            [
              { opacity: 0, transform: "translate(0, 0) scale(0.3)" },
              { opacity: 0.6, transform: `${at(-spread * 0.35)} translate(${side * 0.4}px, ${side * 0.4}px) scale(0.9)`, offset: 0.25 },
              { opacity: 0, transform: `${at(-spread)} translate(${side}px, ${side}px) scale(1.7)` },
            ],
            { duration: 950, delay: 230 + i * 70, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "backwards" },
          ),
        );
      });
    }

    Promise.all(runs.map((a) => a.finished.catch(() => undefined))).then(() => {
      busy.current = false;
    });
  };

  return (
    <button
      type="button"
      aria-label="Rocket charm: launch"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse" || e.pointerType === "pen") launch();
      }}
      onClick={launch}
      className={`charm charm-toy rocket-charm ${className}`}
      style={{ ["--charm-w" as string]: `${width}px`, ["--charm-rot" as string]: `${rotate}deg` }}
    >
      <span ref={pad} aria-hidden="true" className="rocket-pad">
        <span />
        <span />
        <span />
      </span>
      <span ref={body} aria-hidden="true" className="rocket-body">
        <span ref={flame} className="rocket-flame" />
        <Image src="/assets/decorations/charms/rocket-charm.png" alt="" width={224} height={233} sizes={`${width}px`} draggable={false} />
      </span>
    </button>
  );
}
