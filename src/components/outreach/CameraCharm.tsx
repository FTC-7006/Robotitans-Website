"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * The outreach camera charm, as a small toy: press it (click, tap, Enter or
 * Space) and it takes a picture. The lens shutter closes and opens, the
 * charm flashes and kicks back slightly. With reduced motion, the flash is
 * shown without the movement.
 *
 * A "Click me!" sticker sits beside it, its dotted arrow ending at the
 * camera. While the pair is on screen the sticker nudges toward the camera
 * now and then; it leans in and holds while the camera is hovered or
 * focused, cheers on the flash, and stops nudging once a picture is taken.
 */
export function CameraCharm({ className = "", width = 92 }: { className?: string; width?: number }) {
  const [shots, setShots] = useState(0);
  const [snapping, setSnapping] = useState(false);
  const [inView, setInView] = useState(false);
  const rig = useRef<HTMLSpanElement>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // The nudge only runs while the pair is visible.
  useEffect(() => {
    const el = rig.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const snap = () => {
    window.clearTimeout(timer.current);
    // Restart the animation even on rapid presses.
    setSnapping(false);
    requestAnimationFrame(() => {
      setSnapping(true);
      setShots((n) => n + 1);
      timer.current = window.setTimeout(() => setSnapping(false), 700);
    });
  };

  return (
    <span
      ref={rig}
      className={`camera-rig ${className}`}
      style={{ ["--charm-w" as string]: `${width}px` }}
      data-inview={inView || undefined}
      data-snapping={snapping || undefined}
      data-done={shots > 0 || undefined}
    >
      <span aria-hidden="true" className="click-me">
        <span className="click-me-art">
          <Image src="/assets/decorations/charms/click-me-charm.png" alt="" width={1536} height={1024} sizes="220px" draggable={false} />
        </span>
      </span>
      <button
        type="button"
        onClick={snap}
        aria-label="Camera charm: take a picture"
        data-snapping={snapping || undefined}
        className="camera-charm"
        style={{ ["--charm-rot" as string]: "-10deg" }}
      >
        <Image src="/assets/decorations/charms/camera-charm.png" alt="" width={264} height={216} sizes={`${width}px`} draggable={false} />
        {/* Shutter: two blades meet over the lens, then part. */}
        <span aria-hidden="true" className="camera-shutter">
          <span />
          <span />
        </span>
        <span aria-hidden="true" className="camera-flash" />
        <span className="sr-only" aria-live="polite">
          {shots ? `Snap! ${shots === 1 ? "1 picture" : `${shots} pictures`} taken.` : ""}
        </span>
      </button>
    </span>
  );
}
