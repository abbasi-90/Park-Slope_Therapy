import { img } from "../assets";
import { Arrow, Button, Img, Reveal, SectionTag, SplitTitle } from "./ui";

const SITE = "https://www.pstherapyny.com";

/* =========================================================== PRACTITIONER */

export function Practitioner() {
  return (
    <section id="team" className="bg-cream px-5 py-24 md:px-8 md:py-40">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr] md:items-end">
          <div>
            <SectionTag icon="ring">Our team</SectionTag>
            <SplitTitle className="h2 mt-8" text="One clinician, *hand-selected* for you." />
          </div>
          <Reveal delay={150}>
            <p className="lead max-w-[420px] text-ink-2">
              You are matched with a clinician chosen for the exact complexity you’re carrying — and if the fit isn’t right, we’ll seamlessly connect you with another member of our team.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-10 md:mt-24 md:grid-cols-[0.8fr_1fr] md:gap-20">
          <Reveal className="md:sticky md:top-28 md:self-start">
            <div className="relative aspect-[2/3] max-h-[780px] overflow-hidden rounded-[10px]">
              <Img src={img.ali} alt="Alexandra Jacowitz, PsyD — Co-founder of Park Slope Therapy" />
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-full border border-cream/30 bg-ink/40 px-5 py-3 text-cream backdrop-blur-md">
                <span className="eyebrow">Co-founder</span>
                <span className="eyebrow opacity-70">Brooklyn / Telehealth</span>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="eyebrow text-clay">P.S. Therapy · Co-founder</p>
              <h3 className="serif mt-4 text-[clamp(36px,4.6vw,68px)] font-normal leading-[1.02] tracking-[-0.03em]">
                Alexandra <em>Jacowitz,</em> PsyD
              </h3>
              <p className="mt-3 text-[14px] text-umber">Office: Brooklyn/Telehealth · Pronouns: She/Her</p>
            </Reveal>
            <Reveal className="mt-10 space-y-5" delay={100}>
              <p className="lead text-ink-2/90">
                I’m a licensed Clinical Psychologist and Co-Founder of P.S. Therapy. I help high-achieving, millennial women increase their overall mental health.
              </p>
              <p className="lead text-ink-2">
                Oftentimes a symptom (i.e. a panic attack, insomnia, burnout) is just the tip of the iceberg. If you focus only on melting the tip of the iceberg, sooner or later the rest of the glacier will surface. In therapy with me, we focus on the whole icy land mass.
              </p>
              <p className="lead text-ink-2">
                With relief from symptoms comes increased emotional bandwidth. You can use that bandwidth for whatever you want — many of my clients use it to work therapeutically through the rest of their iceberg.
              </p>
            </Reveal>

            <Reveal className="mt-12 border-t border-ink/15" delay={100}>
              {[
                ["Credentials", "Licensed Clinical Psychologist · School Psychology Specialist"],
                ["Education", "Master’s and doctoral degrees in Clinical Psychology, Widener University"],
                ["Training", "University of Pennsylvania Counseling & Psychological Services · Widener Partnership Charter School"],
                ["Modalities", "CBT · ACT · ERP for OCD · MBT · IFS · Behavioral Activation"],
                ["Featured in", "The Cut · Club Mental · Elite Daily"],
              ].map(([k, v]) => (
                <div key={k} className="grid gap-1 border-b border-ink/15 py-5 md:grid-cols-[150px_1fr] md:gap-6">
                  <span className="eyebrow pt-1 text-umber">{k}</span>
                  <span className="text-[16px] leading-snug">{v}</span>
                </div>
              ))}
            </Reveal>
            <Reveal className="mt-10" delay={100}>
              <Button href={`${SITE}/team`} tone="dark">
                Meet the full team
              </Button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================ TREATMENTS */

const SERVICES = [
  {
    t: "Anxiety *therapy*",
    d: "We go beneath surface symptoms to map how your anxiety operates in real time — the hidden loops of avoidance, perfectionism, and reassurance-seeking that quietly keep it running.",
    tags: ["Generalized anxiety", "Social anxiety", "Panic attacks", "OCD", "Work stress", "Health anxiety"],
    a: img.hero,
    href: `${SITE}/anxiety-therapy-brooklyn`,
  },
  {
    t: "Depression *therapy*",
    d: "Evidence-based support for the high-achiever who looks fine on the outside — active strategy, behavioral activation, and a clinician who stays with the harder questions.",
    tags: ["Low mood", "Burnout", "Life transitions", "Behavioral activation"],
    a: img.sofa,
    href: `${SITE}/depression-therapy-brooklyn`,
  },
  {
    t: "ADHD *therapy*",
    d: "Practical, strategy-first work for adults with ADHD — systems, emotional regulation and self-understanding — with diagnostic neuropsych evaluation available in-house.",
    tags: ["Executive function", "Adult ADHD", "Diagnostic clarity", "Women & ADHD"],
    a: img.blogNeuro,
    href: `${SITE}/adhd-therapy-brooklyn-ny`,
  },
  {
    t: "Couples *therapy*",
    d: "In-person couples therapy at our Brooklyn Heights office, with both morning and evening appointments — for communication, intimacy, and the decisions you make together.",
    tags: ["Communication", "Intimacy", "Family planning", "Relationship gridlock"],
    a: img.blogUptown,
    href: `${SITE}/couples-therapy`,
  },
  {
    t: "Kids, teens & *testing*",
    d: "Therapy for kids & teens, family therapy and parent coaching — plus comprehensive neuropsychological evaluations that clarify diagnoses and inform IEPs and 504 plans.",
    tags: ["Kids & teens", "Family therapy", "Parent coaching", "Neuropsych evals"],
    a: img.kids1,
    href: `${SITE}/therapy-for-kids-teens`,
  },
];

const CARD = { bg: "#fcf8f2", fg: "text-ink", sub: "text-ink-2", chip: "border-ink/30", link: "border-ink" };
const POS = ["60% 50%", "45% 40%", "50% 50%", "50% 40%", "50% 45%"];

export function Treatments() {
  return (
    <section id="services" className="relative bg-ink px-5 pt-24 pb-24 text-cream md:px-8 md:pt-36 md:pb-36">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionTag dark icon="plus">Featured services</SectionTag>
            <SplitTitle className="h2 mt-8" text="Care for the *whole* picture." />
          </div>
          <Reveal>
            <p className="lead max-w-[420px] text-cream/80">
              Services for adults, couples, kids &amp; teens — each led by a clinician chosen for the work in front of you. Scroll — the services stack up.
            </p>
          </Reveal>
        </div>

        {/* stacked cards: each one sticks and the next slides over it */}
        <div className="mt-14 flex flex-col gap-5 md:mt-20 md:gap-6">
          {SERVICES.map((s, i) => {
            const c = CARD;
            return (
              <article
                key={s.t}
                className={`group relative flex flex-col-reverse overflow-hidden rounded-[36px] border border-ink/10 shadow-[0_-12px_40px_-18px_rgba(0,0,0,.55)] md:min-h-[460px] md:flex-row md:rounded-[56px] ${c.fg}`}
                style={{ position: "sticky", top: 92 + i * 14, background: c.bg }}
              >
                {/* ghost number */}
                <span aria-hidden className="serif pointer-events-none absolute left-[38%] top-3 hidden text-[clamp(90px,10vw,150px)] leading-none opacity-[0.1] md:block">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="relative flex flex-1 flex-col p-7 md:p-12">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className={`eyebrow rounded-full border px-3.5 py-1.5 ${c.chip}`}>{s.tags[0]}</span>
                    <span className="serif text-[16px] italic opacity-80">In person &amp; telehealth</span>
                  </div>
                  <h3 className="display mt-6" style={{ fontSize: "clamp(36px,4.6vw,68px)" }}>
                    <span className="[&_em]:text-inherit"><ItalicsPlain text={s.t} /></span>
                  </h3>
                  <p className={`lead mt-4 max-w-[520px] ${c.sub}`}>{s.d}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {s.tags.slice(1, 4).map((t) => (
                      <span key={t} className={`rounded-full border px-3.5 py-1.5 text-[12.5px] ${c.chip}`}>{t}</span>
                    ))}
                  </div>
                  <div className="mt-auto pt-8">
                    <a href={s.href} target="_blank" rel="noreferrer" className={`group/l inline-flex items-center gap-2 border-b-2 pb-1 text-[15px] font-semibold ${c.link}`}>
                      Explore this service <Arrow className="transition-transform duration-300 group-hover/l:translate-x-0.5 group-hover/l:-translate-y-0.5" />
                    </a>
                  </div>
                </div>

                <div className="m-3 h-[240px] shrink-0 overflow-hidden rounded-[26px] md:m-4 md:h-auto md:w-[40%] md:rounded-[42px]">
                  <Img
                    src={s.a}
                    alt={s.t.replace(/\*/g, "")}
                    className="transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]"
                    style={{ objectPosition: POS[i] }}
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ItalicsPlain({ text }: { text: string }) {
  return (
    <>
      {text.split("*").map((s, i) => (i % 2 ? <em key={i}>{s}</em> : <span key={i}>{s}</span>))}
    </>
  );
}

/* ============================================================== REVIEWS */

type Review = { q: string; n: string; m: string };

const ROW1: Review[] = [
  { q: "Park Slope Therapy has been an absolute lifeline. Their understanding, responsiveness, and genuine care helped me balance my business and personal growth. The space is warm and welcoming—truly a great network of authentic care, drs, and support in Brooklyn!", n: "Kendall Tichner", m: "Verified client review" },
  { q: "I’m a millennial and I wanted a therapist who understood the problems that millennials face right now. Our mental health is impacted just by existing these days. My therapist, Ali, has helped me tremendously.", n: "P.S. Therapy Client", m: "Individual therapy" },
  { q: "I can’t recommend Park Slope Therapy enough! From the very first session, I felt completely heard and understood. They’re also super responsive, which made scheduling and communication feel seamless. Truly a gem in Brooklyn for anyone seeking thoughtful, affirming support.", n: "Keslie Watts", m: "Verified client review" },
  { q: "I was nervous for my first ever therapy session and Dr. Jacowitz put me at ease immediately.", n: "P.S. Therapy Client", m: "Individual therapy" },
  { q: "Working with Nell has been life-changing. Her compassion and expertise have helped me manage my anxiety and improve my overall well-being.", n: "P.S. Therapy Client", m: "Anxiety therapy" },
];

const ROW2: Review[] = [
  { q: "Ali and Ellen are amazing. I always look forward to my time with Ali or Ellen and recommend Park Slope Therapy to anyone looking for caring and brilliant therapists. Ali always goes above and beyond for her clients and assisted my wife and I in our family planning journey. Park Slope is a true gem in Brooklyn.", n: "Tamara Brenes", m: "Verified client review" },
  { q: "My husband and I have been to many couples therapists and no one has helped us quite like Ellen.", n: "P.S. Therapy Client", m: "Couples therapy" },
  { q: "Park Slope Therapy is wonderful. All of the therapists and staff are so helpful and knowledgeable. As a close colleague, I love working with everyone at Park Slope Therapy and highly recommend their services.", n: "Jaclyn Shlisky", m: "Verified client review" },
  { q: "I wanted a therapist who was collaborative and transparent about the therapy process. Dr. Jacowitz helped me create an action plan to achieve my therapy goals.", n: "P.S. Therapy Client", m: "Individual therapy" },
  { q: "Dr. Jacowitz and the team at Park Slope Therapy are highly skilled clinicians who love what they do. When I send clients to Park Slope Therapy, I know they are in great hands.", n: "Clinical Psychologist", m: "Professional referral" },
];

const STAR = "M12 2l2.9 6.9 7.1.6-5.4 4.7 1.6 7L12 17.6 5.8 21.2l1.6-7L2 9.5l7.1-.6z";

function Stars({ size = 16 }: { size?: number }) {
  return (
    <div className="flex gap-0.5 text-clay">
      {[0, 1, 2, 3, 4].map((k) => (
        <svg key={k} width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d={STAR} /></svg>
      ))}
    </div>
  );
}

function ReviewCard({ r }: { r: Review }) {
  const initials = r.n.split(" ").map((w) => w[0]).slice(0, 2).join("");
  return (
    <figure className="flex w-[300px] shrink-0 flex-col justify-between gap-7 whitespace-normal rounded-[22px] border border-ink/10 bg-cream p-6 shadow-[0_18px_40px_-24px_rgba(20,12,9,.25)] md:w-[400px] md:p-8">
      <div className="flex flex-col gap-4">
        <Stars />
        <blockquote className="text-[16px] leading-[1.55] text-ink-2 md:text-[17px]">“{r.q}”</blockquote>
      </div>
      <figcaption className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-[13px] font-semibold text-peach">{initials}</span>
        <span className="leading-tight">
          <span className="block text-[15px] font-semibold">{r.n}</span>
          <span className="eyebrow mt-1 block text-umber">{r.m}</span>
        </span>
      </figcaption>
    </figure>
  );
}

function Marquee({ items, dir }: { items: Review[]; dir: "left" | "right" }) {
  const doubled = [...items, ...items];
  return (
    <div className="rv-marquee mask-fade-x overflow-hidden">
      <div className={`flex w-max gap-5 py-2 pr-5 ${dir === "left" ? "rv-left" : "rv-right"}`}>
        {doubled.map((r, i) => (
          <ReviewCard key={i} r={r} />
        ))}
      </div>
    </div>
  );
}

export function Reviews() {
  return (
    <section id="reviews" aria-label="Client reviews" className="relative overflow-hidden bg-sand py-24 md:py-36">
      <div className="mx-auto flex max-w-[1100px] flex-col items-center px-5 text-center md:px-8">
        <SectionTag icon="ring">Client reviews</SectionTag>
        <SplitTitle className="h2 mt-8 text-balance" text="Trusted by high-achievers *across Brooklyn.*" />
        <Reveal>
          <p className="lead mt-6 max-w-[560px] text-ink-2">
            Real words from clients and fellow clinicians about working with the Park Slope Therapy team.
          </p>
        </Reveal>
        <Reveal className="mt-8">
          <div className="inline-flex items-center gap-3 rounded-full border border-ink/10 bg-cream px-5 py-2.5">
            <Stars />
            <span className="text-[14px] font-medium">4.6 average · 19 reviews</span>
          </div>
        </Reveal>
      </div>
      <div className="mt-14 flex flex-col gap-5 md:mt-20">
        <Marquee items={ROW1} dir="left" />
        <Marquee items={ROW2} dir="right" />
      </div>
    </section>
  );
}
