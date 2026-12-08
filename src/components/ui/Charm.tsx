import Image from "next/image";

/** Sticker charms in public/assets/decorations/charms/ (name → pixel size). */
export const CHARMS = {
  robot: [278, 245],
  gear: [267, 231],
  trophy: [250, 257],
  wrench: [199, 211],
  screwdriver: [220, 216],
  "checkered-flag": [199, 213],
  camera: [264, 216],
  "clipboard-checklist": [184, 214],
  star: [166, 164],
  microchip: [220, 211],
  rocket: [224, 233],
} as const;

export type CharmName = keyof typeof CHARMS;
export type CharmMotion = "tilt" | "lift" | "spin" | "pop" | "wobble" | "bounce";

/**
 * A sticker charm. Purely decorative (hidden from assistive tech), placed
 * absolutely by the parent through `className`. Each placement picks its
 * own hover motion and resting angle; `drift` adds a slow scroll parallax
 * where the browser supports it and motion is not reduced.
 */
export function Charm({
  name,
  width = 88,
  motion = "tilt",
  rotate = 0,
  drift,
  className = "",
}: {
  name: CharmName;
  width?: number;
  motion?: CharmMotion;
  rotate?: number;
  drift?: "up" | "down";
  className?: string;
}) {
  const [w, h] = CHARMS[name];
  const driftClass = drift === "up" ? "charm-drift" : drift === "down" ? "charm-drift-reverse" : "";
  return (
    <span
      aria-hidden="true"
      className={`charm charm-${motion} ${driftClass} ${className}`}
      style={{ ["--charm-w" as string]: `${width}px`, ["--charm-rot" as string]: `${rotate}deg` }}
    >
      <Image src={`/assets/decorations/charms/${name}-charm.png`} alt="" width={w} height={h} sizes={`${width}px`} draggable={false} />
    </span>
  );
}
