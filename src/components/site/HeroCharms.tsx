"use client";

import Image from "next/image";
import { useRef } from "react";

const DURATION = 1500;

/**
 * The robot and the star above the hero photo, played as one pair. Hovering
 * either one (mouse), tapping either one, or pressing the robot runs a
 * single shared sequence: the robot crouches and turns toward the star, the
 * star twinkles, the robot hops in delight, the star bobs back in answer,
 * and both settle together. A sequence in progress ignores new triggers, so
 * repeated hovering cannot knock the two out of step. With reduced motion
 * only the star's twinkle (light, no movement) is shown.
 */
export function HeroCharms() {
  const robot = useRef<HTMLSpanElement>(null);
  const star = useRef<HTMLSpanElement>(null);
  const glint = useRef<HTMLSpanElement>(null);
  const busy = useRef(false);

  const play = () => {
    const r = robot.current;
    const s = star.current;
    const g = glint.current;
    if (busy.current || !r || !s || !g || typeof r.animate !== "function") return;
    busy.current = true;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const out = "cubic-bezier(0.33, 1, 0.68, 1)";
    const inOut = "cubic-bezier(0.65, 0, 0.35, 1)";

    const runs: Animation[] = [];
    const sparkle = [
      { opacity: 0, transform: "scale(0.2) rotate(0deg)" },
      { opacity: 0, transform: "scale(0.2) rotate(0deg)", offset: 0.3 },
      { opacity: 1, transform: "scale(1) rotate(45deg)", offset: 0.4, easing: "ease-in" },
      { opacity: 0, transform: "scale(0.6) rotate(90deg)", offset: 0.56 },
      { opacity: 0, transform: "scale(0.2) rotate(90deg)" },
    ];

    if (still) {
      runs.push(
        s.animate(
          [
            { filter: "brightness(1)" },
            { filter: "brightness(1.18)", offset: 0.4 },
            { filter: "brightness(1)" },
          ],
          { duration: DURATION },
        ),
        g.animate(
          sparkle.map(({ opacity, offset }) => ({ opacity, offset })),
          { duration: DURATION },
        ),
      );
    } else {
      runs.push(
        r.animate(
          [
            { transform: "none", offset: 0 },
            // Anticipation: crouch, leaning back from the star.
            { transform: "translate(-2px, 3px) rotate(-7deg) scale(1.03, 0.93)", offset: 0.14, easing: out },
            // Notices the star: turns toward it, watching.
            { transform: "translate(4px, -2px) rotate(9deg) scale(1)", offset: 0.3, easing: inOut },
            { transform: "translate(4px, 0) rotate(8deg) scale(1.02, 0.96)", offset: 0.42, easing: out },
            // Delight: a hop toward it.
            { transform: "translate(6px, -13px) rotate(5deg) scale(0.98, 1.03)", offset: 0.53, easing: "ease-in" },
            { transform: "translate(5px, 0) rotate(7deg) scale(1.04, 0.95)", offset: 0.64, easing: out },
            { transform: "translate(3px, -1px) rotate(-3deg)", offset: 0.76, easing: inOut },
            { transform: "none", offset: 1 },
          ],
          { duration: DURATION },
        ),
        s.animate(
          [
            { transform: "none", filter: "brightness(1)", offset: 0 },
            // Waits for the robot to look, then twinkles.
            { transform: "none", filter: "brightness(1)", offset: 0.26, easing: out },
            { transform: "scale(1.32) rotate(18deg)", filter: "brightness(1.15)", offset: 0.4, easing: inOut },
            { transform: "scale(0.94) rotate(-6deg)", filter: "brightness(1)", offset: 0.52, easing: out },
            // Answers the robot's landing with a small bob of its own.
            { transform: "translate(-2px, -7px) scale(1.06) rotate(-8deg)", offset: 0.66, easing: inOut },
            { transform: "translate(0, 1px) rotate(3deg)", offset: 0.82, easing: inOut },
            { transform: "none", filter: "brightness(1)", offset: 1 },
          ],
          { duration: DURATION },
        ),
        g.animate(sparkle, { duration: DURATION }),
      );
    }

    Promise.all(runs.map((a) => a.finished.catch(() => undefined))).then(() => {
      busy.current = false;
    });
  };

  const onHover = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" || e.pointerType === "pen") play();
  };

  return (
    <>
      <button
        type="button"
        aria-label="Robot and star charms: play"
        onPointerEnter={onHover}
        onClick={play}
        className="charm charm-toy -top-[5rem] right-[12%] w-[64px] md:-top-[7rem] md:right-[10%] md:w-[96px]"
        style={{ ["--charm-w" as string]: "96px", ["--charm-rot" as string]: "-12deg" }}
      >
        <span ref={robot} className="toy-part" style={{ transformOrigin: "50% 90%" }}>
          <Image src="/assets/decorations/charms/robot-charm.png" alt="" width={278} height={245} sizes="96px" draggable={false} />
        </span>
      </button>
      {/* The star is part of the robot's toy: hover or tap it too, no second tab stop. */}
      <span
        aria-hidden="true"
        onPointerEnter={onHover}
        onClick={play}
        className="charm charm-toy -top-[4.4rem] right-[1%] w-[36px] md:-top-[4.5rem] md:right-[3%] md:w-[44px]"
        style={{ ["--charm-w" as string]: "44px", ["--charm-rot" as string]: "14deg" }}
      >
        <span ref={star} className="toy-part">
          <Image src="/assets/decorations/charms/star-charm.png" alt="" width={166} height={164} sizes="44px" draggable={false} />
        </span>
        <span ref={glint} className="star-glint">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 0 C12.9 8 16 11.1 24 12 C16 12.9 12.9 16 12 24 C11.1 16 8 12.9 0 12 C8 11.1 11.1 8 12 0Z" />
          </svg>
        </span>
      </span>
    </>
  );
}
