import type { SVGProps } from "react";

export type IconName =
  | "arrow-right"
  | "arrow-down"
  | "arrow-left"
  | "external"
  | "plus"
  | "close"
  | "menu"
  | "expand"
  | "mail"
  | "camera"
  | "copy"
  | "check"
  | "grid"
  | "rows"
  | "instagram"
  | "github"
  | "user";

const paths: Record<IconName, string> = {
  "arrow-right": "M3 10h13M11 5l5 5-5 5",
  "arrow-left": "M17 10H4M9 5l-5 5 5 5",
  "arrow-down": "M10 3v13M5 11l5 5 5-5",
  external: "M7 4h9v9M16 4 5 15",
  plus: "M10 4v12M4 10h12",
  close: "M5 5l10 10M15 5 5 15",
  menu: "M3 6h14M3 10h14M3 14h14",
  expand: "M12 3h5v5M8 17H3v-5M17 3l-6 6M3 17l6-6",
  mail: "M3 5h14v10H3zM3 5l7 6 7-6",
  camera: "M3 7h3l1.5-2h5L14 7h3v9H3zM10 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5",
  copy: "M7 7h9v9H7zM4 13V4h9",
  check: "M4 10.5l4 4 8-9",
  grid: "M3 3h6v6H3zM11 3h6v6h-6zM3 11h6v6H3zM11 11h6v6h-6z",
  rows: "M3 5h14M3 10h14M3 15h14",
  instagram: "M3 3h14v14H3zM10 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6M14.2 5.8h.01",
  github:
    "M7.5 16.5c-3.5 1-3.5-1.8-5-2.2m10 4v-2.7a2.4 2.4 0 0 0-.7-1.8c2.3-.3 4.7-1.1 4.7-5a3.9 3.9 0 0 0-1.1-2.7 3.6 3.6 0 0 0-.1-2.7s-.9-.3-2.9 1a10 10 0 0 0-5.2 0c-2-1.3-2.9-1-2.9-1a3.6 3.6 0 0 0-.1 2.7 3.9 3.9 0 0 0-1.1 2.7c0 3.9 2.4 4.7 4.7 5a2.4 2.4 0 0 0-.7 1.8v2.7",
  user: "M10 3a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7M3.5 17c.8-3 3.4-4.8 6.5-4.8s5.7 1.8 6.5 4.8",
};

/** Authored 20×20 stroke icons; one weight, square caps. */
export function Icon({
  name,
  size = 18,
  ...props
}: { name: IconName; size?: number } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d={paths[name]} />
    </svg>
  );
}
