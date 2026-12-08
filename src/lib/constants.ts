export const C = {
  teal:         "#b8ccd2",
  tealLight:    "#d8e8ec",
  tealMid:      "#7aa0a8",
  tealDim:      "rgba(184,204,210,0.15)",
  tealBorder:   "rgba(184,204,210,0.4)",
  forest:       "#21353f",
  forestDim:    "rgba(33,53,63,0.06)",
  forestBorder: "rgba(33,53,63,0.18)",
  brown:        "#6f6e4b",
  brownLight:   "#dddec4",
  brownDim:     "rgba(111,110,75,0.1)",
  charcoal:     "#1c1c19",
  charcoalMid:  "#3a3a34",
  charcoalSoft: "#6a6a62",
  ivory:        "#f0f0ec",
  pageWhite:    "#fdfcf9",
  sage:         "#e4e1d8",
  sageDark:     "#d8d4ca",
  white:        "#f0f0ec",
  olive:        "#6f6e4b",
  oliveMid:     "#8a8a5e",
  oliveDim:     "rgba(111,110,75,0.1)",
  oliveBorder:  "rgba(111,110,75,0.3)",
  oliveLight:   "#dddec4",
  cobalt:       "#7aa0a8",
  cobaltDim:    "rgba(184,204,210,0.08)",
  cobaltBorder: "rgba(184,204,210,0.25)",
};

export const LOGO_BLACK =
  "/credenza-wordmark.png";

export const ACCESS_REQUEST_URL = import.meta.env.VITE_ACCESS_REQUEST_URL as string;

/** Root URL of the Credenza app (cert tool / designer dashboard). Used for
 *  "Sign in" and "Join" links out of marketing. Env-driven so we can point
 *  at local, preview, or production without a code change. Falls back to
 *  https://trade.usecredenza.com for production if unset. */
export const APP_URL =
  (import.meta.env.VITE_APP_URL as string | undefined) ?? "https://trade.usecredenza.com";
const appBase = APP_URL.replace(/\/$/, "");
export const LOGIN_URL = `${appBase}/login`;
// Vendor signup is live — point at /join/vendor. The legacy
// /waitlist/vendor URL still resolves, so older links keep working.
export const JOIN_VENDOR_URL = `${appBase}/join/vendor`;
// Designer signup is live — point at /join/designer (the active signup
// flow). The cert-tool also redirects /waitlist + /waitlist/designer here
// so any stale links carry through.
export const JOIN_DESIGNER_URL = `${appBase}/join/designer`;

/** Homepage explainer film (3:02).
 *
 *  Served from the public `marketing-assets` bucket in Supabase Storage, not
 *  from /public: the MP4 is ~20 MB, and a binary that size committed to git
 *  stays in the history permanently — every clone and every Vercel build pays
 *  for it forever, and GitHub rejects single files over 100 MB outright. The
 *  poster frame and the caption track are small and are content, so those do
 *  live in /public alongside the rest of the imagery.
 *
 *  Note that serving the video off *.supabase.co requires `media-src` in the
 *  CSP in vercel.json — without it the directive falls back to `default-src
 *  'self'` and the browser blocks the file with no visible error but a dead
 *  player. Env-overridable so a preview build can point at a re-cut. */
export const EXPLAINER_VIDEO_URL =
  (import.meta.env.VITE_EXPLAINER_VIDEO_URL as string | undefined) ??
  "https://hdcyqdxksgnexbtfxsdk.supabase.co/storage/v1/object/public/marketing-assets/credenza-explainer-1080p.mp4";

/** Loops custom-form endpoint for the Week in Design newsletter.
 *  https://loops.so/docs/forms/custom-form — the newsletter-form endpoint is
 *  public by design (no API key), so it is safe to call straight from the
 *  browser. Env-overridable so a preview build can point at a test form. */
export const LOOPS_FORM_URL =
  (import.meta.env.VITE_LOOPS_FORM_URL as string | undefined) ??
  "https://app.loops.so/api/newsletter-form/cmp1e9liq02f90i1h1j7f34w5";
