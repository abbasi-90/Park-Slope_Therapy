import { useEffect, useRef, useState } from "react";
import { img } from "../assets";
import { Arrow, BOOK_URL, Button, Img, Reveal, SectionTag, SplitTitle } from "./ui";

const SITE = "https://www.pstherapyny.com";

/* ============================================================ FIRST VISIT */

const STEPS = [
  { t: "Book a free call", d: "Use the button below to find a time to chat with our Client Coordinator.", time: "15 MIN", icon: img.step1, photo: img.office, readout: "Step 01 · Free call" },
  { t: "Get matched", d: "Our Client Coordinator will call you to help select a therapist and schedule your first appointment.", time: "WITHIN 24 HRS", icon: img.step2, photo: img.virtual, readout: "Step 02 · Therapist match" },
  { t: "Meet your therapist", d: "Meet your new therapist — in person at our Park Slope office or virtually anywhere in New York State.", time: "FIRST SESSION", icon: img.step3, photo: img.inperson, readout: "Step 03 · First session" },
];

export function GettingStarted() {
  const [a, setA] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  // the active step follows the scroll position (the step nearest the viewport centre)
  useEffect(() => {
    let raf = 0;
    const calc = () => {
      raf = 0;
      const mid = window.innerHeight * 0.5;
      let best = 0;
      let bd = Infinity;
      refs.current.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - mid);
        if (d < bd) {
          bd = d;
          best = i;
        }
      });
      setA(best);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(calc);
    };
    calc();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="start" className="bg-cream px-5 py-24 md:px-8 md:py-40">
      <div className="mx-auto grid max-w-[1400px] gap-12 md:grid-cols-[0.9fr_1fr] md:gap-20">
        <div className="md:sticky md:top-24 md:self-start">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[10px] bg-ink md:max-h-[82vh]">
              {STEPS.map((s, i) => (
                <div key={s.t} className="absolute inset-0 transition-all duration-[1100ms]" style={{ opacity: a === i ? 1 : 0, transform: a === i ? "scale(1)" : "scale(1.08)", transitionTimingFunction: "cubic-bezier(.2,.7,.2,1)" }}>
                  <Img src={s.photo} alt={s.t} />
                </div>
              ))}
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-full border border-cream/30 bg-ink/45 px-5 py-3 text-cream backdrop-blur-md">
                <span className="eyebrow">{STEPS[a].readout}</span>
                <span className="eyebrow text-peach">{STEPS[a].time}</span>
              </div>
            </div>
          </Reveal>
        </div>

        <div>
          <SectionTag>How getting started works</SectionTag>
          <SplitTitle className="h2 mt-8" text="Getting started is *easy.*" />

          <div className="mt-10 flex flex-col gap-5 md:mt-12 md:gap-6">
            {STEPS.map((s, i) => {
              const on = a === i;
              return (
                <div
                  key={s.t}
                  ref={(el) => {
                    refs.current[i] = el;
                  }}
                >
                  <div
                    className={`w-full rounded-[18px] border p-6 transition-all duration-700 md:p-8 ${
                      on ? "border-clay/40 bg-white shadow-[0_30px_60px_-30px_rgba(201,68,31,.35)]" : "border-ink/15 bg-transparent"
                    }`}
                    style={{
                      opacity: on ? 1 : 0.45,
                      transform: on ? "translateY(0) scale(1)" : "translateY(0) scale(.98)",
                      transitionTimingFunction: "cubic-bezier(.2,.7,.2,1)",
                    }}
                  >
                    <div className="flex items-start justify-between gap-6">
                      <div>
                        <span className="eyebrow text-clay">STEP {i + 1}</span>
                        <h3 className="h3 mt-3" style={{ fontSize: "clamp(28px,3.4vw,48px)" }}>
                          {s.t}
                        </h3>
                        <p className="lead mt-4 max-w-[460px] text-ink-2">{s.d}</p>
                      </div>
                      <div className="flex shrink-0 flex-col items-end gap-3">
                        <span className="eyebrow text-umber">{s.time}</span>
                        <span className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-[8px] bg-black p-2">
                          <img src={s.icon} alt="" className="h-full w-full object-contain" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <Reveal className="mt-10">
            <Button tone="dark">Book a Free Consult Call</Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ================================================================= FEES */

const FEES = [
  ["Individual therapy", "Anxiety, depression, ADHD & more", "$275–$450", "per session"],
  ["Couples therapy", "In person, Brooklyn Heights", "$400–$500", "per session"],
  ["Kids, teens & family", "Therapy, family work & parent coaching", "$275–$400", "per session"],
  ["Neuropsychological evaluation", "Adults, kids & teens", "$4,000–$8,000", "per evaluation"],
];

export function Fees() {
  return (
    <section id="fees" className="bg-cream px-5 py-24 md:px-8 md:py-40">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-8 md:grid-cols-[1.3fr_1fr] md:items-end">
          <div>
            <SectionTag>Fees</SectionTag>
            <SplitTitle className="h2 mt-8" text="Fees, in *plain sight.*" />
          </div>
          <Reveal>
            <p className="lead max-w-[440px] text-ink-2">
              Our rates are listed before you book. Your Client Coordinator will walk you through the path that fits, and what your out-of-network benefits may return.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 border-t border-ink/30">
          {FEES.map(([t, s, price, unit], i) => (
            <Reveal key={t} delay={i * 70}>
              <div className="group grid grid-cols-1 items-baseline gap-2 border-b border-ink/15 py-7 transition-all duration-500 hover:bg-sand/60 md:grid-cols-[1.4fr_1fr_auto] md:gap-10 md:px-4 md:py-9 md:hover:px-8">
                <div>
                  <h3 className="serif text-[clamp(26px,3vw,44px)] font-normal tracking-[-0.025em]">{t}</h3>
                  <p className="mt-1 text-[14px] text-umber">{s}</p>
                </div>
                <span className="eyebrow hidden text-umber md:block">{unit}</span>
                <span className="serif text-[clamp(28px,3.2vw,48px)] font-normal italic tracking-[-0.02em] text-clay">{price}</span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12">
          <a href={`${SITE}/faqs`} target="_blank" rel="noreferrer" className="group relative block overflow-hidden rounded-[10px] bg-ink p-8 text-cream md:p-12">
            <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full opacity-60 blur-3xl transition-transform duration-1000 group-hover:scale-125" style={{ background: "radial-gradient(circle,#c9441f,transparent 70%)" }} />
            <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
              <div className="max-w-[640px]">
                <p className="eyebrow text-peach">Out-of-network, made easy</p>
                <h3 className="serif mt-4 text-[clamp(28px,3.4vw,52px)] font-normal leading-[1.08] tracking-[-0.025em]">
                  We handle the insurance claims for you. <em className="text-peach">Many plans reimburse 50%–80%.</em>
                </h3>
                <p className="mt-4 text-[15px] text-cream/80">Our team verifies your benefits, explains your coverage and submits claims on your behalf after every session.</p>
              </div>
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-peach text-ink transition-transform duration-500 group-hover:rotate-45">
                <Arrow className="scale-150" />
              </span>
            </div>
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* ================================================================== FAQ */

const FAQS = [
  ["Where is the practice located?", "Park Slope Therapy is located at 32 Court Street, Suite 1808, Brooklyn NY 11201. Our practice is on the 18th floor and is easily accessible with an elevator and doorman."],
  ["What are your rates?", "Therapy with a licensed therapist ranges from $275–$450 for individual therapy, $400–$500 for couples therapy, and $275–$400 for kids and family therapy. Neuropsychological evaluations with a licensed neuropsychologist range from $4,000–$8,000."],
  ["Do you accept insurance?", "We’re an out-of-network practice and do not bill insurance directly — but our team verifies your benefits, explains your coverage, answers insurance questions, and submits claims on your behalf. Many plans reimburse 50%–80% of the cost of out-of-network therapy after applicable deductibles are met."],
  ["Do you offer virtual sessions?", "Yes. We offer telehealth and video sessions for clients who would rather do therapy from their own home, as well as in-person sessions in Brooklyn."],
  ["What is your cancellation policy?", "We require 24 hours’ notice for cancelling or rescheduling appointments. Your therapist will work with you to find a regularly recurring session time that works for you."],
  ["How do I know if my child needs a neuropsych evaluation?", "You know your child is ready when there is a gap between their potential and their actual academic or social/emotional performance. Neuropsych evals help clarify diagnoses (i.e. ADHD, ASD, learning differences) and inform treatment, IEPs and 504 plans."],
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-cream px-5 py-24 md:px-8 md:py-40">
      <div className="mx-auto grid max-w-[1400px] gap-14 md:grid-cols-[1fr_1.2fr] md:gap-20">
        <div className="md:sticky md:top-28 md:self-start">
          <SectionTag icon="ring">Questions</SectionTag>
          <SplitTitle className="h2 mt-8" text="Asked before *every first call.*" />
          <Reveal className="mt-10 flex items-center gap-5 rounded-[10px] border border-ink/15 p-5">
            <div className="h-20 w-20 shrink-0 overflow-hidden rounded-full">
              <Img src={img.ali} alt="Dr. Alexandra Jacowitz" style={{ objectPosition: "50% 20%" }} />
            </div>
            <div>
              <p className="text-[15px] leading-snug text-ink-2/90">Still deciding? Talk it through with our Client Coordinator — a free 15 minute call.</p>
              <a href={BOOK_URL} target="_blank" rel="noreferrer" className="group mt-2 inline-flex items-center gap-1.5 text-[14px] font-medium text-clay">
                Book a call <Arrow className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </Reveal>
        </div>

        <div className="border-t border-ink/30">
          {FAQS.map(([q, a], i) => {
            const on = open === i;
            return (
              <div key={q} className="border-b border-ink/15">
                <button onClick={() => setOpen(on ? null : i)} className="flex w-full items-center justify-between gap-6 py-6 text-left md:py-7">
                  <span className={`serif text-[clamp(20px,2vw,28px)] font-normal tracking-[-0.015em] transition-colors ${on ? "text-clay" : ""}`}>{q}</span>
                  <span className={`relative h-8 w-8 shrink-0 rounded-full border border-ink/25 transition-transform duration-500 ${on ? "rotate-45 bg-ink" : ""}`}>
                    <span className={`absolute left-1/2 top-1/2 h-px w-3 -translate-x-1/2 ${on ? "bg-cream" : "bg-ink"}`} />
                    <span className={`absolute left-1/2 top-1/2 h-3 w-px -translate-y-1/2 ${on ? "bg-cream" : "bg-ink"}`} />
                  </span>
                </button>
                <div className="grid transition-all duration-700" style={{ gridTemplateRows: on ? "1fr" : "0fr", opacity: on ? 1 : 0, transitionTimingFunction: "cubic-bezier(.2,.7,.2,1)" }}>
                  <p className="lead max-w-[620px] overflow-hidden pb-0 text-ink-2" style={{ paddingBottom: on ? 28 : 0, transition: "padding .7s" }}>{a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ================================================================ FOOTER */

export function Footer() {
  const social = [
    ["Instagram", "https://www.instagram.com/p.s.therapy"],
    ["Facebook", "https://www.facebook.com/PSTherapyNY"],
    ["LinkedIn", "https://www.linkedin.com/company/pstherapyny"],
    ["Pinterest", "http://www.pinterest.com/pstherapyny"],
  ];
  const services = [
    ["Anxiety Therapy", "/anxiety-therapy-brooklyn"],
    ["Depression Therapy", "/depression-therapy-brooklyn"],
    ["ADHD Therapy", "/adhd-therapy-brooklyn-ny"],
    ["Couples Therapy", "/couples-therapy"],
    ["Therapy for kids & teens", "/therapy-for-kids-teens"],
    ["Neuropsych Testing", "/neuropsych-brooklyn-adults"],
  ];
  const explore = [
    ["Approach", "#approach"],
    ["Team", "#team"],
    ["Services", "#services"],
    ["Reviews", "#reviews"],
    ["Fees", "#fees"],
    ["FAQs", "#faq"],
  ];
  const label = "eyebrow text-peach";
  const link = "text-[15px] text-cream/80 transition-colors duration-300 hover:text-peach";
  const wrap = "mx-auto max-w-[1400px] px-5 md:px-8";

  return (
    <footer className="relative w-full overflow-hidden bg-ink text-cream">
      {/* full-width contact band */}
      <div className="w-full bg-peach text-ink">
        <div className={`${wrap} grid gap-8 py-8 sm:grid-cols-2 md:py-10 lg:grid-cols-[1.4fr_1fr_1fr_auto] lg:items-center lg:gap-12`}>
          <a href="https://maps.app.goo.gl/DsMz2yiYsqzeqg2c7" target="_blank" rel="noreferrer" className="group">
            <p className="eyebrow text-ink/70">Visit the practice</p>
            <p className="serif mt-2 text-[clamp(26px,2.4vw,36px)] leading-[1.1] tracking-[-0.01em]">
              32 Court St, Ste 1808, Brooklyn, NY 11201
            </p>
          </a>
          <div>
            <p className="eyebrow text-ink/70">Call</p>
            <a href="tel:9292979753" className="mt-2 block text-[20px] font-semibold hover:text-clay">929-297-9753</a>
          </div>
          <div>
            <p className="eyebrow text-ink/70">Hours</p>
            <p className="mt-2 text-[20px] font-semibold">Mon–Fri · 9am–7pm</p>
          </div>
          <a
            href="https://maps.app.goo.gl/DsMz2yiYsqzeqg2c7"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex w-fit items-center gap-3 rounded-full bg-ink px-6 py-3.5 text-[14px] font-medium text-cream transition-colors duration-500 hover:bg-clay"
          >
            Get directions
            <Arrow className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>

      {/* glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-10%] top-[120px] h-[560px] w-[560px] rounded-full opacity-25 blur-3xl"
        style={{ background: "radial-gradient(circle,#c9441f,transparent 70%)" }}
      />

      {/* CTA + links */}
      <div className={`${wrap} relative pt-20 md:pt-32`}>
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SplitTitle
            className="display"
            as="h2"
            text="Ready when *you are.*"
            style={{ fontSize: "clamp(56px,10vw,160px)" }}
            italicClass="text-peach"
          />
          <Reveal className="flex flex-col items-start gap-4 lg:items-end lg:pb-4">
            <Button tone="peach">Book a Free Consult Call</Button>
            <span className="text-[14px] text-cream/70">Free 15 minute call · Matched within 24 hours</span>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-10 border-t border-cream/15 pt-12 sm:grid-cols-2 md:mt-24 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div className="max-w-[320px]">
            <img src={img.logo} alt="p.s. therapy" className="w-[130px]" style={{ filter: "brightness(0) invert(1)" }} />
            <p className="mt-5 text-[15px] leading-relaxed text-cream/70">
              Thoughtful, personalised therapy in Park Slope, Brooklyn — and virtually anywhere in New York State.
            </p>
          </div>
          <div>
            <p className={label}>Services</p>
            <ul className="mt-5 space-y-3">
              {services.map(([l, h]) => (
                <li key={l}>
                  <a href={SITE + h} target="_blank" rel="noreferrer" className={link}>{l}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className={label}>Explore</p>
            <ul className="mt-5 space-y-3">
              {explore.map(([l, h]) => (
                <li key={l}>
                  <a href={h} className={link}>{l}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className={label}>Follow</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {social.map(([l, h]) => (
                <a
                  key={l}
                  href={h}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-cream/25 px-4 py-2 text-[14px] text-cream/90 transition-colors duration-300 hover:border-peach hover:bg-peach hover:text-ink"
                >
                  {l}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* full-bleed wordmark */}
      <div className="relative mt-16 w-full px-2 md:mt-24 md:px-4">
        <img
          src={img.logo}
          alt=""
          aria-hidden
          className="mx-auto block w-full opacity-[0.12]"
          style={{ filter: "brightness(0) invert(1)" }}
        />
      </div>

      {/* legal bar */}
      <div className="relative w-full border-t border-cream/15">
        <div className={`${wrap} flex flex-col gap-4 py-6 text-[13px] text-cream/65 md:flex-row md:items-center md:justify-between`}>
          <p>© 2026 by Park Slope Professional Psychological Services PC</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={`${SITE}/privacy-policy`} target="_blank" rel="noreferrer" className="transition-colors hover:text-peach">Privacy Policy</a>
            <span>Design preview mockup</span>
            <a
              href="#top"
              className="group inline-flex items-center gap-2 rounded-full border border-cream/25 py-2 pl-4 pr-2 text-cream/90 transition-colors duration-300 hover:border-peach hover:text-peach"
            >
              Back to top
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-cream/10 transition-colors duration-300 group-hover:bg-peach group-hover:text-ink">
                <svg width="12" height="12" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M7 12V2M3 6l4-4 4 4" /></svg>
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
