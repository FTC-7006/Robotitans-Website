import Image from "next/image";
import type { Profile } from "@/content/types";
import { Icon } from "@/components/ui/Icon";

/**
 * The portrait's place on the card (2:3), as a share of the card. Measured to
 * sit inside the open centre of all four card designs, clear of the sticker
 * icons along their edges, so the full artwork frames every photo.
 */
const WINDOW = { left: 0.2, top: 0.13, width: 0.6, height: 0.5 };
const WINDOW_ASPECT = (WINDOW.width * 2) / (WINDOW.height * 3);
/** Portraits are 3:4 after their camera rotation. */
const PHOTO_ASPECT = 3 / 4;
/** Where the head lands in the window, and how tall it is. */
const TARGET = { x: 0.5, y: 0.36, head: 0.3 };

/**
 * Crop for one portrait: scale so every head is the same size, then shift
 * so it sits at the same point in the window. Only crops and scales; the
 * photo keeps its proportions. Returns the photo's box as percentages of
 * the window (it may overflow; the window clips it).
 */
export function framePortrait(focus: Profile["focus"], photoAspect = PHOTO_ASPECT, boxAspect = WINDOW_ASPECT) {
  const f = focus ?? { x: 0.5, y: 0.3, head: 0.26 };
  const cover = Math.max(1, boxAspect / photoAspect);
  const s = Math.max(cover, Math.min(2.6, TARGET.head / f.head));
  const h = s * 100;
  const w = ((s * photoAspect) / boxAspect) * 100;
  const clamp = (v: number, min: number) => Math.min(0, Math.max(min, v));
  return {
    width: `${w.toFixed(2)}%`,
    height: `${h.toFixed(2)}%`,
    left: `${clamp(TARGET.x * 100 - f.x * w, 100 - w).toFixed(2)}%`,
    top: `${clamp(TARGET.y * 100 - f.y * h, 100 - h).toFixed(2)}%`,
  };
}

const tint = {
  programming: "bg-programming",
  building: "bg-building",
  management: "bg-management",
  coaching: "bg-surface-alt",
} as const;

const labelInk = {
  programming: "text-programming-ink",
  building: "text-building-ink",
  management: "text-management-ink",
  coaching: "text-brand",
} as const;

/**
 * One member on their subteam's illustrated card. The art frames the
 * card; the photo sits in its open centre, the name below it.
 */
export function ProfileCard({ profile, priority = false }: { profile: Profile; priority?: boolean }) {
  const key = profile.subteamKey ?? "coaching";
  const titleId = `profile-${profile.id}`;
  const box = profile.coach && !profile.focus ? null : framePortrait(profile.focus);

  return (
    <article aria-labelledby={titleId} className="@container relative aspect-[2/3] w-full">
      {profile.card ? (
        <Image
          src={profile.card}
          alt=""
          fill
          sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, (min-width: 480px) 46vw, 92vw"
          className="pointer-events-none select-none object-contain"
          preload={priority}
        />
      ) : (
        <div className={`absolute inset-[3%] rounded-[1.75rem] border border-line ${tint[key]}`} />
      )}

      <div
        className="absolute overflow-hidden rounded-[1.1rem] bg-surface-alt shadow-[0_10px_22px_-14px_rgb(16_27_39/0.5),0_0_0_2px_white]"
        style={{
          left: `${WINDOW.left * 100}%`,
          top: `${WINDOW.top * 100}%`,
          width: `${WINDOW.width * 100}%`,
          height: `${WINDOW.height * 100}%`,
        }}
      >
        {profile.photo ? (
          box ? (
            <div className="absolute" style={box}>
              <Image
                src={profile.photo}
                alt={`${profile.firstName}${profile.subteam ? `, ${profile.subteam}` : ""}`}
                fill
                sizes="(min-width: 1280px) 30vw, (min-width: 768px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          ) : (
            <Image
              src={profile.photo}
              alt={`Photo to come for ${profile.firstName}`}
              fill
              sizes="(min-width: 768px) 20vw, 60vw"
              className="object-cover"
            />
          )
        ) : (
          <div
            role="img"
            aria-label={`Photo to come for ${profile.firstName}`}
            className="absolute inset-0 flex items-center justify-center text-brand/50"
          >
            <Icon name="user" size={64} strokeWidth={0.9} />
          </div>
        )}
        {!profile.coach && profile.roleLabel ? (
          <span className="t-label absolute bottom-1.5 left-1.5 rounded-full bg-ink px-2 py-0.5 text-[clamp(0.6875rem,3.4cqw,0.75rem)] text-on-brand">
            {profile.roleLabel}
          </span>
        ) : null}
      </div>

      <div className="absolute left-[20%] right-[20%] top-[66%] flex flex-col">
        <p className={`t-label text-[clamp(0.625rem,4.2cqw,0.8125rem)] font-bold ${labelInk[key]}`}>
          {profile.coach ? profile.roleLabel : profile.subteam}
        </p>
        <h3
          id={titleId}
          className="mt-1.5 text-[clamp(1rem,10cqw,1.875rem)] leading-[1.02] tracking-[-0.02em] [overflow-wrap:anywhere]"
        >
          {profile.firstName}
        </h3>
      </div>
    </article>
  );
}
