/**
 * FTCScout settings. FTCScout's public REST API needs no key; requests are
 * made on the server only and cached.
 *
 * Data is refreshed at most every `revalidateSeconds`. FTCScout itself
 * updates after events sync from FIRST, so figures are not real-time.
 */
export const ftcscout = {
  teamNumber: 7006,
  baseUrl: "https://api.ftcscout.org/rest/v1",
  revalidateSeconds: 60 * 60 * 6,
  timeoutMs: 8000,
  /** Public page used for "view on FTCScout" links. */
  teamPage: (team: number, season: number) => `https://ftcscout.org/teams/${team}?season=${season}`,
};
