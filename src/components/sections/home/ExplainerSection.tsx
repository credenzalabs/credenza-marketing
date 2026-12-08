import { useRef, useState } from "react";
import { Play } from "lucide-react";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { useReveal } from "@/hooks/useReveal";
import { C, EXPLAINER_VIDEO_URL } from "@/lib/constants";

// ─── Explainer video ─────────────────────────────────────────────────────────────
//
// Sits on the same forest ground as the LogoBar directly above it, so the two
// read as one dark chapter between the hero and How It Works. The film itself
// is ivory, which is the whole reason for the dark ground — framed on white it
// would dissolve into the page.
//
// Nothing of the video is fetched until someone presses play. The <video>
// element is not merely `preload="none"` — it does not exist in the DOM until
// `playing` flips, so the browser cannot speculatively open a connection for
// it. Until then the section costs one 110 KB poster image.
//
// The MP4 is the one asset served from Supabase Storage rather than /public:
// 20 MB of binary would sit in git history forever and ride along on every
// clone and deploy. The poster and the captions are small and are content —
// they belong in the repo where a copy change shows up in a diff.

const POSTER_SRC = "/explainer-poster.jpg";
const CAPTIONS_SRC = "/credenza-explainer.vtt";
const RUNTIME = "3:04";

export function ExplainerSection() {
  const ref = useReveal();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  return (
    <section ref={ref} id="explainer" className="reveal bg-forest pt-16 md:pt-20 pb-20 md:pb-28">
      <div className="container">
        {/* Section header */}
        <div className="max-w-2xl mx-auto text-center">
          <Eyebrow light>Watch the explainer</Eyebrow>
          <h2
            className="font-freight text-ivory mb-10 md:mb-12"
            style={{ fontSize: "clamp(1.9rem, 3vw, 2.7rem)", lineHeight: 1.1, letterSpacing: "-0.025em" }}
          >
            The whole program—
            <br />
            <span className="italic text-teal">in three minutes.</span>
          </h2>
        </div>

        {/* Player. aspect-video reserves the full height before the poster
            decodes, so nothing below it shifts on load. */}
        <div
          className="relative mx-auto w-full max-w-[1000px] aspect-video overflow-hidden bg-page-white"
          style={{ border: `1px solid ${C.cobaltBorder}` }}
        >
          {playing ? (
            <video
              ref={videoRef}
              className="w-full h-full"
              src={EXPLAINER_VIDEO_URL}
              poster={POSTER_SRC}
              controls
              autoPlay
              playsInline
              preload="auto"
            >
              {/* Same-origin out of /public, so this needs no crossOrigin on
                  the element — a cross-origin track would be blocked unless
                  the video opted into CORS too. */}
              <track
                kind="captions"
                src={CAPTIONS_SRC}
                srcLang="en"
                label="English"
              />
            </video>
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              data-analytics-label="Play Explainer Video"
              aria-label={`Play the Credenza explainer video, ${RUNTIME}`}
              className="group absolute inset-0 w-full h-full cursor-pointer border-0 p-0 bg-transparent"
            >
              <img
                src={POSTER_SRC}
                alt=""
                width={1600}
                height={900}
                className="w-full h-full object-cover"
              />

              {/* No scrim at rest. A flat wash over an ivory frame reads as a
                  dead grey still rather than a film worth starting, so the
                  poster stays at full brightness and contrast comes from the
                  forest disc instead. The wash appears only on hover, as
                  feedback. */}
              <span
                aria-hidden="true"
                className="absolute inset-0 transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                style={{ backgroundColor: "rgba(33,53,63,0.12)" }}
              />

              <span
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center"
              >
                <span
                  className="flex items-center justify-center rounded-full transition-all duration-200 group-hover:scale-105"
                  style={{
                    width: "76px",
                    height: "76px",
                    backgroundColor: C.forest,
                    outline: `0.5px solid ${C.teal}`,
                    outlineOffset: "7px",
                  }}
                >
                  {/* Nudged right so the triangle's optical centre lands on
                      the circle's centre. */}
                  <Play size={24} strokeWidth={1.5} fill={C.teal} color={C.teal} style={{ marginLeft: "3px" }} />
                </span>
              </span>
            </button>
          )}
        </div>

        {/* Runtime sits under the frame rather than over it — overlaid on the
            poster it landed on the product panel and had to fight the ivory
            for contrast. Naming the captions here is the only place a visitor
            learns they exist before committing three minutes. */}
        <p
          className="text-center mt-5 uppercase"
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "0.68rem",
            letterSpacing: "0.14em",
            fontWeight: 600,
            color: "rgba(240,240,236,0.55)",
          }}
        >
          {RUNTIME} · Captions available
        </p>
      </div>
    </section>
  );
}
