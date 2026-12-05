import { useCallback, useEffect, useRef, useState } from "react";
import Slide from "./components/Slide";
import Timeline from "./components/Timeline";
import Ending from "./components/Ending";
import Credits from "./components/Credits";
import { slides } from "./data/slides";
import { slideDuration } from "./lib/blood";

// Color of the word "Blood" in the title: it turns redder with every slide.
const bloodWordColors = ["#ece6dc", "#dcaaa4", "#c96a63", "#b3302b", "#b0161a"];

const reducedMotion =
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

// Loads every photo up front and reads its shape, so slides never jump or flash.
function usePhotoRatios() {
  const [ratios, setRatios] = useState(null);
  useEffect(() => {
    let alive = true;
    Promise.all(
      slides.map(
        (s) =>
          new Promise((resolve) => {
            const img = new Image();
            img.onload = () => resolve(img.naturalWidth / img.naturalHeight);
            img.onerror = () => resolve(3 / 2);
            img.src = s.src;
          }),
      ),
    ).then((r) => alive && setRatios(r));
    return () => {
      alive = false;
    };
  }, []);
  return ratios;
}

export default function App() {
  const ratios = usePhotoRatios();
  // Each visit to a slide gets its own key, so the animation replays every time.
  const visit = useRef(0);
  const [view, setView] = useState({ index: 0, key: "v0" });
  const [leaving, setLeaving] = useState(null); // the slide fading out underneath
  const [doneKey, setDoneKey] = useState(null); // the visit whose blood has finished growing
  const [ended, setEnded] = useState(false);
  const [creditsOpen, setCreditsOpen] = useState(false);

  const index = view.index;
  const slide = slides[index];
  const isLast = index === slides.length - 1;
  const ready = doneKey === view.key;

  // The button only appears after the color has drained and the blood has grown,
  // so the viewer has to watch it happen.
  useEffect(() => {
    if (!ratios) return;
    const wait = reducedMotion
      ? 300
      : slideDuration(slides[view.index].blood) * 1000;
    const t = setTimeout(() => setDoneKey(view.key), wait);
    return () => clearTimeout(t);
  }, [view, ratios]);

  useEffect(() => {
    if (!leaving) return;
    const t = setTimeout(() => setLeaving(null), 1000);
    return () => clearTimeout(t);
  }, [leaving]);

  const goTo = useCallback(
    (i) => {
      visit.current += 1;
      setLeaving(view);
      setView({ index: i, key: `v${visit.current}` });
    },
    [view],
  );

  const next = useCallback(() => {
    if (!ready) return;
    if (isLast) setEnded(true);
    else goTo(index + 1);
  }, [ready, isLast, index, goTo]);

  const back = useCallback(() => {
    if (index > 0 && !ended) goTo(index - 1);
  }, [index, ended, goTo]);

  const restart = () => {
    setEnded(false);
    goTo(0);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (creditsOpen || ended || e.target.closest?.("button, a")) return;
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        next();
      }
      if (e.key === "ArrowLeft") back();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, back, ended, creditsOpen]);

  const layers = leaving ? [leaving, view] : [view];

  return (
    <div className={`app${ended ? " is-ended" : ""}`}>
      <header className="masthead">
        <h1 className="title">
          50 Years of{" "}
          <span
            className="title__blood"
            style={{ color: bloodWordColors[index] }}
          >
            Blood
          </span>
        </h1>
      </header>

      <main className="stage">
        {ratios &&
          layers.map((v) => (
            <Slide
              key={v.key}
              slide={slides[v.index]}
              ratio={ratios[v.index]}
              state={
                v === view ? (leaving ? "entering" : "current") : "leaving"
              }
            />
          ))}
        {!ratios && <p className="loading">Loading…</p>}
        {ended && <Ending onRestart={restart} />}
      </main>

      <section
        className="info"
        aria-live="polite"
        hidden={ended}
      >
        <div
          className="info__text"
          key={view.key}
        >
          <p className="info__year">{slide.year}</p>
          <p className="info__caption">{slide.caption}</p>
        </div>
        <div className="info__actions">
          {index > 0 && (
            <button
              type="button"
              className="btn btn--quiet"
              onClick={back}
              aria-label="Go back one photo"
            >
              ←
            </button>
          )}
          <button
            type="button"
            className={`btn btn--next${ready ? " is-ready" : ""}`}
            onClick={next}
            disabled={!ready}
          >
            {isLast ? "Don’t forget us" : "Don’t look away"}
            <span aria-hidden="true"> →</span>
          </button>
        </div>
      </section>

      <Timeline
        slides={slides}
        index={index}
      />

      <footer className="footer">
        <button
          type="button"
          className="link"
          onClick={() => setCreditsOpen(true)}
        >
          Photo credits
        </button>
      </footer>

      <Credits
        open={creditsOpen}
        onClose={() => setCreditsOpen(false)}
      />
    </div>
  );
}
