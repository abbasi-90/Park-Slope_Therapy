import { useEffect, useState } from "react";
import { img } from "../assets";

/**
 * Intro preloader: ink curtain, counter 000 → 100, logo reveal,
 * then the curtain lifts (curved edge) and the hero begins its scale-in.
 */
export function Preloader({ onDone, onLift }: { onDone: () => void; onLift: () => void }) {
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState<"loading" | "lift" | "gone">("loading");

  useEffect(() => {
    document.body.classList.add("is-loading");
    let imgReady = false;
    const pre = new Image();
    pre.onload = pre.onerror = () => (imgReady = true);
    pre.src = img.hero;

    const start = performance.now();
    const MIN = 2600;
    let raf = 0;
    const tick = (t: number) => {
      const el = t - start;
      // ease-out progress; hold at 92 until hero image is loaded
      let target = Math.min(1, el / MIN);
      target = 1 - Math.pow(1 - target, 2.2);
      let v = target * 100;
      if (!imgReady) v = Math.min(v, 92);
      setCount((c) => Math.max(c, Math.round(v)));
      if (v >= 100) {
        setCount(100);
        setTimeout(() => {
          setPhase("lift");
          onLift();
        }, 350);
        setTimeout(() => {
          setPhase("gone");
          document.body.classList.remove("is-loading");
          onDone();
        }, 350 + 1300);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.body.classList.remove("is-loading");
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (phase === "gone") return null;
  const lifting = phase === "lift";

  return (
    <div
      aria-hidden
      className="fixed inset-0 z-[100] flex flex-col justify-between text-cream"
      style={{
        background: "#140c09",
        transform: lifting ? "translateY(-101%)" : "translateY(0)",
        transition: "transform 1.2s cubic-bezier(0.76, 0, 0.18, 1)",
        borderBottomLeftRadius: lifting ? "50% 8vh" : "0",
        borderBottomRightRadius: lifting ? "50% 8vh" : "0",
      }}
    >
      {/* top bar */}
      <div className="flex items-start justify-between px-5 pt-6 md:px-8 md:pt-8">
        <span className="eyebrow opacity-70" style={{ animation: "ps-fade 1s .2s both" }}>
          Park Slope Therapy
        </span>
        <span className="eyebrow hidden opacity-70 md:block" style={{ animation: "ps-fade 1s .35s both" }}>
          32 Court St · Brooklyn, NY
        </span>
      </div>

      {/* center logo */}
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-8">
        <div className="overflow-hidden">
          <img
            src={img.logo}
            alt=""
            className="w-[min(70vw,460px)]"
            style={{
              filter: "brightness(0) invert(1)",
              animation: "ps-rise 1.2s cubic-bezier(.2,.7,.2,1) .3s both",
            }}
          />
        </div>
        <div className="h-px w-[min(60vw,320px)] overflow-hidden bg-cream/15" style={{ animation: "ps-fade 1s .6s both" }}>
          <div
            className="h-full bg-peach"
            style={{ width: `${count}%`, transition: "width .25s linear" }}
          />
        </div>
        <p
          className="serif text-center text-[clamp(16px,1.6vw,22px)] italic text-peach"
          style={{ animation: "ps-fade 1.2s .9s both" }}
        >
          Therapy built for depth, not volume.
        </p>
      </div>

      {/* counter */}
      <div className="flex items-end justify-between px-5 pb-6 md:px-8 md:pb-8">
        <div
          className="serif leading-none text-cream"
          style={{ fontSize: "clamp(72px, 15vw, 220px)", fontWeight: 300, letterSpacing: "-0.04em" }}
        >
          {String(count).padStart(3, "0")}
        </div>
        <span className="eyebrow mb-3 text-right opacity-70" style={{ animation: "ps-fade 1s .5s both" }}>
          Boutique psychotherapy
          <br />
          &amp; neuropsychology
        </span>
      </div>
    </div>
  );
}
