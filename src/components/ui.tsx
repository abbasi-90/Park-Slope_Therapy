import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/* ------------------------------------------------------------------ hooks */

export function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen] as const;
}

/** progress 0 → 1 while a tall section scrolls past (sticky-stage pattern) */
export function useStageProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const calc = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const v = total <= 0 ? 0 : Math.min(1, Math.max(0, -r.top / total));
      setP(v);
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
  return [ref, p] as const;
}

/** progress 0 → 1 as an element travels from viewport bottom to viewport top */
export function useTravelProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const calc = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      setP(Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height))));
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
  return [ref, p] as const;
}

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/* ------------------------------------------------------------ primitives */

export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
  style,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "p" | "li" | "span";
  style?: CSSProperties;
}) {
  const [ref, seen] = useInView<HTMLDivElement>(0.12);
  const T = Tag as any;
  return (
    <T
      ref={ref}
      className={`reveal ${seen ? "in-view" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms`, ...style }}
    >
      {children}
    </T>
  );
}

/**
 * Word-by-word mask reveal title. Use *asterisks* for italic words.
 * e.g. "Meet our *co-founder.*"
 */
export function SplitTitle({
  text,
  className = "h2",
  italicClass = "",
  as: Tag = "h2",
  baseDelay = 0,
  style,
}: {
  text: string;
  className?: string;
  italicClass?: string;
  as?: "h1" | "h2" | "h3" | "p";
  baseDelay?: number;
  style?: CSSProperties;
}) {
  const [ref, seen] = useInView<HTMLHeadingElement>(0.2);
  const parts = text.split("*");
  const words: { w: string; em: boolean }[] = [];
  parts.forEach((seg, i) => {
    seg
      .split(/\s+/)
      .filter(Boolean)
      .forEach((w) => words.push({ w, em: i % 2 === 1 }));
  });
  const T = Tag as any;
  return (
    <T ref={ref} className={`${className} ${seen ? "in-view" : ""}`} style={style}>
      {words.map((o, i) => (
        <span key={i}>
          <span className="word-mask">
            <span
              className={`word-inner ${o.em ? `italic ${italicClass}` : ""}`}
              style={{ transitionDelay: `${baseDelay + i * 55}ms` }}
            >
              {o.w}
            </span>
          </span>{" "}
        </span>
      ))}
    </T>
  );
}

export function SectionTag({
  children,
  dark = false,
  icon = "dot",
}: {
  children: ReactNode;
  dark?: boolean;
  icon?: "dot" | "plus" | "ring";
}) {
  return (
    <Reveal>
      <div
        className={`inline-flex items-center gap-2.5 rounded-full border px-4 py-2 ${
          dark ? "border-cream/25 text-cream" : "border-ink/30 text-ink-2"
        }`}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={dark ? "#ffb38a" : "#c9441f"} strokeWidth="1.5">
          {icon === "dot" && <circle cx="12" cy="12" r="4" />}
          {icon === "ring" && (
            <>
              <circle cx="12" cy="12" r="9" />
              <circle cx="12" cy="12" r="3" />
            </>
          )}
          {icon === "plus" && <path d="M12 3v18M3 12h18" />}
        </svg>
        <span className="eyebrow">{children}</span>
      </div>
    </Reveal>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg className={className} width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M3 11L11 3M5 3h6v6" />
    </svg>
  );
}

export const BOOK_URL = "https://www.pstherapyny.com/therapyservices-free-consult";

export function Button({
  children,
  href = BOOK_URL,
  tone = "light",
  className = "",
}: {
  children: ReactNode;
  href?: string;
  tone?: "light" | "dark" | "peach";
  className?: string;
}) {
  const tones = {
    light: "bg-cream text-ink hover:bg-peach",
    dark: "bg-ink text-cream hover:bg-clay",
    peach: "bg-peach text-ink hover:bg-cream",
  } as const;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`group inline-flex items-center gap-3 rounded-full px-7 py-4 text-[15px] font-medium transition-colors duration-500 ${tones[tone]} ${className}`}
    >
      {children}
      <Arrow className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
}

export function Img({
  src,
  alt,
  className = "",
  style,
}: {
  src: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
}) {
  return <img src={src} alt={alt} loading="lazy" decoding="async" className={`block h-full w-full object-cover ${className}`} style={style} />;
}
