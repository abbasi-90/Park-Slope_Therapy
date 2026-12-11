import { useEffect, useState } from "react";
import { img } from "../assets";
import { Arrow, BOOK_URL } from "./ui";

const NAV = [
  { label: "Approach", href: "#approach" },
  { label: "Team", href: "#team" },
  { label: "Services", href: "#services" },
  { label: "Reviews", href: "#reviews" },
  { label: "Fees", href: "#fees" },
  { label: "FAQs", href: "#faq" },
];

export function Header({ ready }: { ready: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // light = pill floats over the dark hero (cream text on smoked glass)
  const light = !scrolled && !open;

  return (
    <>
      <header
        className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 transition-all duration-700 md:px-6 md:pt-5"
        style={{
          transform: ready ? "translateY(0)" : "translateY(-140%)",
          opacity: ready ? 1 : 0,
          transitionTimingFunction: "cubic-bezier(.2,.7,.2,1)",
        }}
      >
        <div
          className={`pointer-events-auto mx-auto flex items-center justify-between gap-4 rounded-full border pl-6 pr-2 backdrop-blur-xl transition-all duration-500 md:pl-8 ${
            scrolled ? "max-w-[1060px] py-2" : "max-w-[1180px] py-2.5 md:py-3"
          } ${
            light
              ? "border-cream/20 bg-ink/35 shadow-[0_10px_40px_rgba(20,12,9,.25)]"
              : open
                ? "border-cream/15 bg-ink shadow-none"
                : "border-ink/10 bg-cream/85 shadow-[0_12px_40px_rgba(20,12,9,.14)]"
          }`}
        >
          <a href="#top" className="relative z-10 block w-[96px] shrink-0 md:w-[118px]" aria-label="Park Slope Therapy">
            <img
              src={img.logo}
              alt="Park Slope Therapy"
              className="w-full transition-[filter] duration-500"
              style={{ filter: light || open ? "brightness(0) invert(1)" : "none" }}
            />
          </a>

          <nav className="hidden items-center gap-0.5 lg:flex">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className={`rounded-full px-4 py-2 text-[14px] font-medium transition-colors duration-300 ${
                  light ? "text-cream/90 hover:bg-cream/15" : "text-ink-2 hover:bg-ink/5"
                }`}
              >
                {n.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <a
              href={BOOK_URL}
              target="_blank"
              rel="noreferrer"
              className={`group hidden items-center gap-2 rounded-full px-5 py-3 text-[14px] font-medium transition-colors duration-500 md:inline-flex ${
                light ? "bg-cream text-ink hover:bg-peach" : "bg-ink text-cream hover:bg-clay"
              }`}
            >
              Book a free call
              <Arrow className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label="Menu"
              aria-expanded={open}
              className={`relative z-10 flex h-11 w-11 flex-col items-center justify-center gap-[6px] rounded-full transition-colors duration-500 lg:hidden ${
                light || open ? "bg-cream/15" : "bg-ink/5"
              }`}
            >
              <span
                className={`h-px w-5 transition-all duration-500 ${light || open ? "bg-cream" : "bg-ink"} ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
              />
              <span
                className={`h-px w-5 transition-all duration-500 ${light || open ? "bg-cream" : "bg-ink"} ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* mobile menu */}
      <div
        className="fixed inset-0 z-40 flex flex-col justify-center bg-ink px-8 text-cream lg:hidden"
        style={{
          clipPath: open ? "circle(150% at 90% 5%)" : "circle(0% at 90% 5%)",
          transition: "clip-path .9s cubic-bezier(.7,0,.2,1)",
          pointerEvents: open ? "auto" : "none",
        }}
      >
        {NAV.map((n, i) => (
          <a
            key={n.href}
            href={n.href}
            onClick={() => setOpen(false)}
            className="serif border-b border-cream/10 py-4 text-[40px] font-normal"
            style={{
              opacity: open ? 1 : 0,
              transform: open ? "none" : "translateY(20px)",
              transition: `all .7s cubic-bezier(.2,.7,.2,1) ${open ? 300 + i * 60 : 0}ms`,
            }}
          >
            {n.label}
          </a>
        ))}
        <a href={BOOK_URL} target="_blank" rel="noreferrer" className="mt-8 inline-flex w-fit rounded-full bg-peach px-7 py-4 text-ink">
          Book a free 15 minute call
        </a>
      </div>
    </>
  );
}
