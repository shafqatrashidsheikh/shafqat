/**
 * Offline / connection copy — official GPW Srinagar institutional tone.
 */

export const CONNECTION_ERROR_TIPS = [
  "Check that Wi‑Fi or mobile data is turned on",
  "Verify router or modem connection lights",
  "Make sure Airplane mode is switched off",
  "Wait a moment and reload the page",
] as const;

export const CONNECTION_ERROR_COPY = {
  brand: "Government Polytechnic for Women, Srinagar",
  title: "No Internet Connection",
  body: "We are unable to reach the institute portal right now. Please check your network connection and try again.",
  tryLabel: "Troubleshooting steps",
  tips: CONNECTION_ERROR_TIPS,
  retry: "Try Again",
  home: "Go to Homepage",
  errorCode: "ERR_INTERNET_DISCONNECTED",
  gameHint: "Space / ↑ / tap to jump · collect ★ for bonus points",
  gameTitle: "Campus Dash · Offline Activity",
  gameReady: "Tap or press Space to start",
  gameOver: "Game over",
  gameRetry: "Press Space or tap to play again",
  /** Legacy aliases */
  eyebrow: "GPW Srinagar",
  statusIndicator: "Offline",
  statusLabel: "No Connection · Offline",
  footerNote: "ERR_INTERNET_DISCONNECTED",
} as const;

export const OFFLINE_FAIL_QUIPS = [
  "Textbook tackle — ouch!",
  "Wi‑Fi ghost got you!",
  "Chai spill hazard!",
  "Lab report collision!",
  "Router rage quit!",
  "Almost… then physics!",
] as const;

export const OFFLINE_MILESTONES: { at: number; label: string }[] = [
  { at: 50, label: "Warm-up complete ✓" },
  { at: 100, label: "Semester unlocked!" },
  { at: 200, label: "Dean’s list energy" },
  { at: 350, label: "Campus legend!" },
  { at: 500, label: "Offline GOAT 🐐" },
];

export function isBrowserOffline(): boolean {
  if (typeof navigator === "undefined") return false;
  return navigator.onLine === false;
}

export function isNetworkLikeError(error: unknown): boolean {
  if (isBrowserOffline()) return true;
  if (error == null) return false;

  const message =
    error instanceof Error
      ? `${error.name} ${error.message}`
      : typeof error === "string"
        ? error
        : String(error);

  const status =
    typeof error === "object" && error !== null
      ? Number(
          ("status" in error && (error as { status?: unknown }).status) ??
            ("statusCode" in error && (error as { statusCode?: unknown }).statusCode) ??
            NaN,
        )
      : NaN;

  if (Number.isFinite(status) && (status === 0 || status === 408 || status === 429 || status >= 500)) {
    return true;
  }

  return /failed to fetch|networkerror|network request failed|load failed|timeout|timed out|aborted|econnrefused|econnreset|enotfound|offline|err_network|err_internet_disconnected|err_connection|503|502|504|cloudflare|temporarily unavailable|service unavailable|fetch failed/i.test(
    message,
  );
}
