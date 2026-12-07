"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * The outreach camera charm, as a small toy: press it (click, tap, Enter or
 * Space) and it takes a picture. The lens shutter closes and opens, the
 * charm flashes and kicks back slightly. With reduced motion, the flash is
 * shown without the movement.
 */
export function CameraCharm({ className = "", width = 92 }: { className?: string; width?: number }) {
  const [shots, setShots] = useState(0);
  const [snapping, setSnapping] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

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
    <button
      type="button"
      onClick={snap}
      aria-label="Camera charm: take a picture"
      data-snapping={snapping || undefined}
      className={`camera-charm ${className}`}
      style={{ ["--charm-w" as string]: `${width}px`, ["--charm-rot" as string]: "-10deg" }}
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
  );
}
