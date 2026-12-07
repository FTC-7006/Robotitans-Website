import Image from "next/image";
import type { Photo } from "@/content/types";
import { Icon } from "./Icon";

type Props = {
  photo: Photo;
  sizes: string;
  className?: string;
  imgClassName?: string;
  preload?: boolean;
  objectPosition?: string;
  /** Placeholder tone to match the surface it sits on. */
  tone?: "dark" | "light" | "forest";
  /** Hide the placeholder's own label (when the parent labels it). */
  bare?: boolean;
};

const tones = {
  dark: { bg: "bg-photo-dark", ink: "text-highlight/80" },
  forest: { bg: "bg-brand-deep", ink: "text-highlight/85" },
  light: { bg: "bg-photo-light", ink: "text-ink-muted" },
} as const;

/**
 * Fills its (relatively positioned, sized) parent. With no `src` it shows a
 * quiet placeholder with one short note, so a missing photo never passes
 * as real. The required size lives in the content file (placeholderLabel),
 * exposed to the team as a tooltip rather than printed on the page.
 */
export function SitePhoto({
  photo,
  sizes,
  className = "",
  imgClassName = "",
  preload,
  objectPosition,
  tone = "dark",
  bare = false,
}: Props) {
  if (photo.src) {
    return (
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        preload={preload}
        className={`object-cover ${imgClassName} ${className}`}
        style={objectPosition ? { objectPosition } : undefined}
      />
    );
  }

  const t = tones[tone];
  return (
    <div
      role="img"
      aria-label={`${photo.alt}: photo to come`}
      title={photo.placeholderLabel}
      className={`absolute inset-0 flex items-center justify-center ${t.bg} ${className}`}
    >
      {bare ? null : (
        <span className={`caption flex items-center gap-2 ${t.ink}`}>
          <Icon name="camera" size={16} />
          Photo to come
        </span>
      )}
    </div>
  );
}
