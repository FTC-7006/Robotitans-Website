import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/**
 * The link preview shown when the site is shared (Discord, iMessage,
 * Instagram bio links…). Built once at build time from the team photo,
 * the logo and the site's own fonts (public/assets/brand/fonts/).
 */
export const alt = "The RoboTitans, FTC Team 7006, Chicago Math & Science Academy";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const root = process.cwd();
const fonts = join(root, "public/assets/brand/fonts");
const [photo, logo, fraunces, frauncesItalic, syne] = await Promise.all([
  readFile(join(root, "src/assets/og/team-photo.jpg"), "base64"),
  readFile(join(root, "public/assets/brand/logo/robotitans-primary-logo.png"), "base64"),
  readFile(join(fonts, "Fraunces/static/Fraunces_72pt-Light.ttf")),
  readFile(join(fonts, "Fraunces/static/Fraunces_72pt-Italic.ttf")),
  readFile(join(fonts, "Syne/static/Syne-ExtraBold.ttf")),
]);

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#172D45", color: "#F1F4F6" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 470, padding: "56px 0 52px 60px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain img */}
            <img src={`data:image/png;base64,${logo}`} width={64} height={64} alt="" />
            <div style={{ display: "flex", flexDirection: "column", fontFamily: "Syne", fontSize: 28, lineHeight: 1 }}>
              <span style={{ fontSize: 13, letterSpacing: 1.2, color: "#DCECF8" }}>FIRST TECH CHALLENGE</span>
              <span style={{ marginTop: 6 }}>Team 7006</span>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", lineHeight: 0.86 }}>
            <span style={{ fontFamily: "Fraunces Italic", fontSize: 54, color: "#DCECF8" }}>The</span>
            <span style={{ fontFamily: "Fraunces", fontSize: 132, letterSpacing: -5 }}>Robo</span>
            <span style={{ fontFamily: "Fraunces", fontSize: 132, letterSpacing: -5, paddingLeft: 56 }}>Titans</span>
          </div>
          <span style={{ fontFamily: "Syne", fontSize: 18, letterSpacing: 1.5, color: "#B8C4CD" }}>
            CHICAGO MATH &amp; SCIENCE ACADEMY
          </span>
        </div>
        <div style={{ display: "flex", flex: 1, padding: "40px 0 40px 10px" }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain img */}
          <img
            src={`data:image/jpeg;base64,${photo}`}
            width={720}
            height={550}
            alt=""
            style={{ objectFit: "cover", borderRadius: "28px 0 0 28px" }}
          />
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Fraunces", data: fraunces, weight: 300, style: "normal" },
        { name: "Fraunces Italic", data: frauncesItalic, weight: 400, style: "italic" },
        { name: "Syne", data: syne, weight: 800, style: "normal" },
      ],
    },
  );
}
