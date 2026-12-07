# RoboTitans · FTC Team 7006

The website of the RoboTitans, the FIRST Tech Challenge robotics team at Chicago Math & Science Academy.

It introduces the team and its members, documents our robots season by season, tells the story of our outreach, and shows how to partner with us.

## Built with

- [Next.js](https://nextjs.org) (App Router) and React
- TypeScript
- Tailwind CSS
- Competition results and awards from [FTCScout](https://ftcscout.org)

## Running it locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
|---|---|
| `npm run dev` | Development server with live reload |
| `npm run build` | Checks the content files, then builds the production site |
| `npm start` | Serves the production build |
| `npm run lint` | Lints the code |
| `npm run check:content` | Checks that every photo and link in the content files exists |
| `npm run refresh:achievements` | Updates awards and event results from FTCScout |

## Updating content

Site content lives in `src/data/` as JSON, separate from the code:

| File | Content |
|---|---|
| `members.json` | Team members and coaches |
| `member-photo-framing.json` | How each portrait is cropped (head position and size) |
| `seasons.json` | Robots and the season archive |
| `achievements.json` | Awards and event results (refreshed from FTCScout) |
| `outreach.json` | Outreach events and their photos |
| `outreach-instagram-links.json` | Instagram posts for outreach photos |
| `site-content.json` | Contact details, partner text and sponsors |

Images live in `public/assets/`. A photo referenced in the content files appears on the site once its file exists; `npm run check:content` reports anything missing.

## Deploying

Set `NEXT_PUBLIC_SITE_URL` to the site's public address (for example `https://example.org`) so link previews use the right URLs. Awards refresh weekly through the GitHub Action in `.github/workflows/`.

## Contact

robotitans@cmsatitans.net · [Instagram](https://www.instagram.com/robotitans7006/) · [GitHub](https://github.com/FTC-7006)

FIRST® and FIRST® Tech Challenge are registered trademarks of FIRST®, which is not overseeing or endorsing this website.
