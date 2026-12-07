import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Fraunces, Syne } from "next/font/google";
import "./globals.css";

/** Editorial display: headings, names, pull quotes. */
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT", "WONK"],
  display: "swap",
});

/** Functional text: paragraphs, navigation, buttons, interface. */
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  display: "swap",
});

/** Expressive accents: labels, the team number, short captions in caps. */
const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
});

const description =
  "FTC Team 7006 RoboTitans, the FIRST Tech Challenge robotics team at Chicago Math & Science Academy. Meet the team, see the robot, and support our season.";

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL to the live address when deploying, so link
  // previews use absolute URLs.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "RoboTitans · FTC Team 7006 · Chicago Math & Science Academy",
  openGraph: {
    type: "website",
    siteName: "RoboTitans · FTC Team 7006",
    title: "The RoboTitans · FTC Team 7006",
    description,
  },
  twitter: { card: "summary_large_image", title: "The RoboTitans · FTC Team 7006", description },
  description,
};

export const viewport: Viewport = {
  themeColor: "#172D45",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${bricolage.variable} ${syne.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
