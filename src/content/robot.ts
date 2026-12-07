import data from "@/data/seasons.json";
import { resolvePhoto } from "@/lib/assets";
import type { RobotShowcase } from "./types";

/**
 * Last season's robot, shown as an engineering retrospective.
 * Edit "showcase" in src/data/seasons.json. Photos live in
 * public/assets/robots/bagel/.
 */
const s = data.showcase as unknown as RobotShowcase;

export const robot: RobotShowcase = {
  ...s,
  photo: resolvePhoto(s.photo),
  iterations: s.iterations.map((f) => resolvePhoto(f)),
};

