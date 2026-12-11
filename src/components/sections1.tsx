import { useState } from "react";
import { img } from "../assets";
import { Arrow, Button, Reveal, SectionTag, SplitTitle, useStageProgress, Img } from "./ui";

/* ================================================================= HERO */

const PINS = [
  { x: 27, y: 52, label: "Anxiety & depression therapy", href: "#services" },
  { x: 71, y: 36, label: "Neuropsych testing", href: "#services" },
  { x: 50, y: 24, label: "Couples therapy", href: "#services" },
];

export function Hero({ ready }: { ready: boolean }) {
  const [active, setActive] = useState<number | null>(null);

  const photoScale = ready ? 1 : 0.36;
  const pinsOn = ready;

  return (
    <section id="top" className="relative bg-ink" style={{ height: "100svh" }}>
      <h1 className="sr-only">Park Slope Therapy — Therapy and Neuropsych Testing Built for Depth, not Volume.</h1>
      <div className="relative h-full w-full overflow-hidden bg-ink">
        {/* scaling photo frame */}
        <div
          className="absolute inset-0 overflow-hidden will-change-transform"
          style={{
            transform: `scale(${photoScale})`,
            borderRadius: ready ? "0px" : "40px",
            transition: "transform 1.8s cubic-bezier(.7,0,.15,1), border-radius 1.8s cubic-bezier(.7,0,.15,1)",
          }}
        >
          <img
            src={img.hero}
            alt="A therapist and client in conversation in a bright Brooklyn office"
            className="h-full w-full object-cover"
            style={{ objectPosition: "65% center" }}
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(20,12,9,.55) 0%, rgba(20,12,9,.12) 32%, rgba(20,12,9,.2) 55%, rgba(20,12,9,.85) 100%)" }} />
        </div>

        {/* hotspot pins */}
        <div className="absolute inset-0 hidden md:block" style={{ opacity: pinsOn ? 1 : 0, transition: "opacity .6s", pointerEvents: pinsOn ? "auto" : "none" }}>
          {PINS.map((pin, i) => (
            <div key={pin.label} className="absolute" style={{ left: `${pin.x}%`, top: `${pin.y}%` }}>
              <a
                href={pin.href}
                aria-label={pin.label}
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                className="relative block h-10 w-10 -translate-x-1/2 -translate-y-1/2"
                style={{
                  opacity: ready ? 1 : 0,
                  transform: `translate(-50%,-50%) scale(${ready ? 1 : 0.4})`,
                  transition: `opacity .6s ${2.4 + i * 0.25}s, transform .8s ${2.4 + i * 0.25}s cubic-bezier(.2,.7,.2,1)`,
                }}
              >
                <span
                  className="absolute left-[7px] top-[7px] h-[26px] w-[26px] rounded-full border border-cream/30 bg-cream/15 backdrop-blur-md"
                  style={{ animation: `ps-pin-breathe 2.8s ease-in-out ${i * 0.7}s infinite`, boxShadow: "0 4px 16px rgba(20,14,10,.28)" }}
                />
                <span
                  className="absolute left-[7px] top-[7px] h-[26px] w-[26px] rounded-full border border-cream/60"
                  style={{ animation: `ps-pin-ripple 2.8s ease-out ${i * 0.7}s infinite` }}
                />
                <span className="absolute left-4 top-4 h-2 w-2 rounded-full bg-cream" style={{ boxShadow: "0 0 8px rgba(255,240,220,.85)" }} />
              </a>
              <div
                className="pointer-events-none absolute left-6 top-0 flex items-center"
                style={{
                  opacity: active === i ? 1 : 0,
                  transform: active === i ? "translate(0,-50%)" : "translate(-8px,-50%)",
                  transition: "all .5s cubic-bezier(.2,.7,.2,1)",
                }}
              >
                <span className="block h-px w-10 border-t border-dashed border-cream" />
                <span className="flex items-center gap-3 rounded-full bg-cream px-4 py-2.5 text-[13px] font-medium whitespace-nowrap text-ink shadow-xl">
                  {pin.label}
                  <Arrow />
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* eyebrow */}
        <div className="absolute inset-x-0 top-[104px] flex justify-center px-6 md:top-[120px]">
          <p
            className="eyebrow max-w-[90vw] text-center text-cream/90"
            style={{
              opacity: ready ? 1 : 0,
              transform: ready ? "none" : "translateY(20px)",
              transition: "opacity 1s 1.3s, transform 1s 1.3s cubic-bezier(.2,.7,.2,1)",
            }}
          >
            Boutique psychotherapy &amp; neuropsychology · Brooklyn &amp; NY telehealth
          </p>
        </div>

        {/* headlines */}
        <div
          className="absolute inset-x-0 bottom-[16vh] px-5 md:bottom-[14vh] md:px-8"
        >
          <div className="mx-auto max-w-[1400px]">
            <div className="overflow-hidden">
              <div
                className="display text-cream"
                style={{
                  fontSize: "clamp(46px, 12.2vw, 190px)",
                  animation: ready ? "ps-rise 1.4s cubic-bezier(.2,.7,.2,1) 1.1s both" : undefined,
                  opacity: ready ? undefined : 0,
                }}
              >
                Built for depth,
              </div>
            </div>
            <div className="overflow-hidden">
              <div
                className="display italic text-peach"
                style={{
                  fontSize: "clamp(46px, 12.2vw, 190px)",
                  animation: ready ? "ps-rise 1.4s cubic-bezier(.2,.7,.2,1) 1.3s both" : undefined,
                  opacity: ready ? undefined : 0,
                }}
              >
                not volume.
              </div>
            </div>
          </div>
        </div>

        {/* bottom bar */}
        <div
          className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 px-5 pb-6 text-cream md:px-8 md:pb-8"
          style={{ opacity: ready ? 1 : 0, transition: "opacity 1s 1.8s" }}
        >
          <p className="max-w-[320px] text-[13px] leading-relaxed text-cream/80 md:text-[14px]">
            Therapy and neuropsych testing for Brooklyn adults, couples, kids &amp; teens.
          </p>
          <Button href="https://www.pstherapyny.com/therapyservices-free-consult" className="shrink-0 !px-5 !py-3 text-[13px] md:!px-6 md:!py-3.5">
            Book a free call
          </Button>
        </div>
      </div>
    </section>
  );
}

/* ============================================================== PRESS */

const PRESS = [
  { src: img.pressBi, alt: "Business Insider", href: "https://www.businessinsider.com/mother-daughter-businesses-duo-million-dollar-business-mothers-day-2022-4" },
  { src: img.pressElite, alt: "Elite Daily", href: "https://www.elitedaily.com/dating/do-i-like-girls" },
  { src: img.pressCut, alt: "The Cut", href: "https://www.thecut.com/2022/02/30-years-love-languages.html" },
];

export function Press() {
  const row = [...PRESS, ...PRESS, ...PRESS, ...PRESS];
  return (
    <section className="border-b border-ink/10 bg-cream py-10 md:py-14">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-8 px-5 md:flex-row md:items-center md:gap-14 md:px-8">
        <p className="eyebrow shrink-0 text-umber">Featured press</p>
        <div className="marquee relative min-w-0 flex-1 overflow-hidden" style={{ maskImage: "linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)" }}>
          <div className="marquee-track flex">
            {[0, 1].map((k) => (
              <div key={k} className="flex shrink-0 items-center">
                {row.map((l, i) => (
                  <a key={`${k}-${i}`} href={l.href} target="_blank" rel="noreferrer" className="mx-6 block w-[170px] opacity-80 transition-opacity hover:opacity-100 md:mx-10 md:w-[200px]">
                    <img src={l.src} alt={l.alt} className="w-full mix-blend-multiply" />
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================ APPROACH */

const STANDARDS = [
  {
    t: "Top-Tier Clinical Depth",
    d: "Our psychologists and senior therapists bring advanced training from leading medical centers and graduate institutions. Whether you’re navigating high-stakes burnout, relationship gridlock, or a pediatric neuropsych evaluation, you get active, evidence-based strategy—never passive nodding.",
  },
  {
    t: "A Curated, Selective Team",
    d: "We don’t hire at scale or match you through an automated quiz. Every clinician on our Park Slope roster is hand-selected for sharp diagnostic insight, specialized expertise, and genuine warmth—ensuring you’re paired with someone built for the exact complexity you’re carrying.",
  },
  {
    t: "Effortless from Call One",
    d: "Starting therapy shouldn’t feel like a second job. Our Client Coordinator personally guides your therapist match within 24 hours, and our team submits your out-of-network insurance claims electronically after every session—so you can focus on the work, not the paperwork.",
  },
];

export function Approach() {
  const [ref, p] = useStageProgress<HTMLDivElement>();
  const idx = Math.min(2, Math.floor(p * 3.0));
  const laneA = 38 - p * 125; // left lane (2 tiles): starts lower
  const laneB = 4 - p * 140; // right lane (3 tiles): starts higher

  return (
    <section id="approach" className="relative bg-cream">
      <div ref={ref} className="relative" style={{ height: "320vh" }}>
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <div className="relative z-10 mx-auto grid w-full max-w-[1400px] grid-cols-1 gap-10 px-5 md:grid-cols-[1.05fr_1fr] md:px-8">
            <div className="max-w-[640px]">
              <SectionTag>Our approach</SectionTag>
              <SplitTitle
                className="h2 mt-8"
                text="High-caliber care in Brooklyn, built around *three core standards.*"
                style={{ fontSize: "clamp(34px, 4.6vw, 70px)" }}
              />
              <div className="mt-10 border-t border-ink/15">
                {STANDARDS.map((s, i) => {
                  const on = i === idx;
                  return (
                    <div key={s.t} className="border-b border-ink/15 py-5">
                      <div className="flex items-baseline gap-5">
                        <span className="eyebrow w-8 text-clay">0{i + 1}</span>
                        <h3 className={`h3 transition-opacity duration-500 ${on ? "opacity-100" : "opacity-35"}`}>{s.t}</h3>
                      </div>
                      <div
                        className="grid transition-all duration-700"
                        style={{ gridTemplateRows: on ? "1fr" : "0fr", opacity: on ? 1 : 0 }}
                      >
                        <p className="lead overflow-hidden pl-[52px] pt-0 text-ink-2" style={{ paddingTop: on ? 14 : 0, transition: "padding .7s" }}>
                          {s.d}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div aria-hidden className="hidden md:block" />
          </div>

          {/* flying image lanes: 2 on the left, 3 on the right */}
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[48%] gap-5 md:flex md:pr-8 lg:gap-6">
            <div className="flex min-w-0 flex-1 flex-col gap-5 lg:gap-6" style={{ transform: `translateY(${laneA}vh)` }}>
              <Tile src={img.sofa} alt="Calm seating area with a patterned pillow" />
              <Tile src={img.inperson} alt="Bright Park Slope therapy office" pos="40% 50%" />
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-5 lg:gap-6" style={{ transform: `translateY(${laneB}vh)` }}>
              <Tile src={img.blogUptown} alt="Notes and conversation during a session" pos="35% 50%" />
              <Tile src={img.kids1} alt="Cards and tools used in therapy" />
              <Tile src={img.blogNeuro} alt="Sunlit consultation room" pos="45% 50%" />
            </div>
          </div>
          {/* mobile backdrop */}
          <div className="absolute inset-0 -z-0 opacity-[0.07] md:hidden">
            <Img src={img.inperson} alt="" />
          </div>
        </div>
      </div>

      {/* facts */}
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 border-y border-ink/15 px-5 md:grid-cols-3 md:px-8">
        {[
          ["24h", "Therapist match by our Client Coordinator"],
          ["15′", "Free intro call, no commitment"],
          ["50–80%", "Typical out-of-network reimbursement*"],
        ].map(([n, l], i) => (
          <Reveal key={n} delay={i * 120} className={`py-10 md:py-14 ${i > 0 ? "md:border-l md:border-ink/15 md:pl-10" : ""}`}>
            <div className="serif text-[clamp(56px,8vw,120px)] font-normal leading-none tracking-[-0.04em]">{n}</div>
            <p className="mt-4 max-w-[260px] text-[15px] text-umber">{l}</p>
          </Reveal>
        ))}
      </div>
      <p className="mx-auto max-w-[1400px] px-5 pt-4 pb-24 text-[12px] text-umber md:px-8">
        *After applicable deductibles are met. Park Slope Therapy is an out-of-network practice; our team verifies benefits and submits claims on your behalf.
      </p>
    </section>
  );
}


/* equal-size image tile used in the Approach lanes (same width + height everywhere) */
function Tile({ src, alt, pos = "50% 50%" }: { src: string; alt: string; pos?: string }) {
  return (
    <div className="relative w-full shrink-0 overflow-hidden rounded-[10px]" style={{ aspectRatio: "3 / 4" }}>
      <Img src={src} alt={alt} className="absolute inset-0" style={{ objectPosition: pos }} />
    </div>
  );
}
