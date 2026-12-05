import { IkigaiMark } from "../../components/IkigaiMark";
import { Reveal } from "../../components/Reveal";
import { SiteHeader } from "../../components/SiteHeader";

const EXPERIENCE = [
  {
    range: "Dec 2022 — Mar 2025",
    title: "Software Engineer",
    company: "KiwiCo",
    highlights: [
      "Replaced one-off landing pages with a CMS-driven marketing platform with dynamic routing and internal tooling, so marketing could launch campaigns faster with zero engineering involvement.",
      "Launched a new subscription acquisition flow end to end, from extending core platform APIs for product-specific purchases to the Next.js landing pages, growing subscription revenue 20%.",
      "Ran rapid A/B tests on the homepage and product pages with Optimizely and led marketing campaign launches during peak traffic, growing product sales 20%.",
      "Reworked site-wide search with new interactions and a dedicated results page, and added Mixpanel tracking that raised search-to-click conversion 15%.",
      "Rebuilt the baby subscription line with backend engineers, shipping new brand components, 18 subscription-box pages, and an age-tailored experience that doubled deluxe-plan adoption and lifted average order value 25%.",
      "Led a frontend architecture redesign across six core e-commerce pages, creating reusable components that brought multiple subscription lines together for 100K+ monthly active users.",
    ],
  },
  {
    range: "May 2022 — Aug 2022",
    title: "Software Engineer Teaching Assistant",
    company: "Galvanize",
    highlights: [
      "Mentored 30+ students through a full-time JavaScript software engineering curriculum, guiding them from first principles to shipped projects.",
      "Led office hours, lectures, and pair programming sessions, supporting capstone projects built on full-stack technologies and relational databases.",
    ],
  },
  {
    range: "Dec 2020 — Jun 2021",
    title: "UX Designer",
    company: "Lavelle & Associates",
    highlights: [
      "Designed and implemented the firm's first design system in Figma, establishing typography, color, and component standards across platforms.",
      "Designed core pages and inquiry flows, improving digital visibility 5x through SEO audits, email campaign optimization, and targeted ads.",
    ],
  },
];

export default function AboutPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader active="about" />

      <section className="tablet:px-10 tablet:pt-16 mx-auto w-full max-w-280 px-6 pt-12 pb-2">
        <Reveal>
          <h1 className="tablet:text-[52px] text-ink max-w-190 font-serif text-[34px] leading-[1.1] font-normal tracking-[-0.01em]">
            Thoughtful interfaces backed by solid engineering.
          </h1>
        </Reveal>
      </section>

      <section className="tablet:px-10 tablet:pt-6 mx-auto w-full max-w-280 px-6 pt-5 pb-2">
        <Reveal delay={80}>
          <div className="tablet:gap-5 tablet:text-[17px] tablet:leading-[1.7] text-body flex max-w-170 flex-col gap-4 text-[15px] leading-relaxed">
            <p>
              👩🏻‍💻 I&apos;m a software engineer who cares about the details:
              frontend architecture, clean code, and interfaces that work the
              way people expect.
            </p>
            <p>
              🌱 I studied biology at UC San Diego and started out in UX design
              before moving into engineering through Hack Reactor, where I later
              came back as a teaching assistant. After that, I spent a little
              over two years at KiwiCo building subscription products end to
              end, from technical design through production, working closely
              with product and design teams.
            </p>
            <p>
              🎮{" "}
              <strong className="text-ink font-semibold">
                Outside of work:
              </strong>{" "}
              golf, cooking, dancing, playing with my dog Bumper, and video
              games: Marvel Rivals (top 2% rank), League of Legends, Valorant,
              CS:GO, TFT, Overwatch, Mario Kart, and Smash.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="tablet:px-10 tablet:pt-13 mx-auto w-full max-w-280 px-6 pt-10 pb-2">
        <div className="text-label tablet:mb-6 mb-5 font-mono text-xs tracking-[0.16em] uppercase">
          Experience
        </div>
        <div className="flex flex-col">
          {EXPERIENCE.map((role) => (
            <Reveal key={role.company}>
              <div className="tablet:flex-row tablet:gap-6 border-border-soft flex flex-col gap-1.5 border-t py-5">
                <div className="tablet:w-37.5 text-faint w-full shrink-0 font-mono text-[13px]">
                  {role.range}
                </div>
                <div className="flex-1">
                  <div className="tablet:text-xl text-ink font-serif text-lg">
                    {role.title} ·{" "}
                    <span className="text-faint">{role.company}</span>
                  </div>
                  <ul className="text-subtle mt-2 space-y-2 text-sm leading-relaxed">
                    {role.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-2.5">
                        <span className="text-faint mt-px">—</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="tablet:mt-13 tablet:py-16 bg-surface-alt border-border mt-10 border-t py-12">
        <div className="tablet:px-10 tablet:gap-11 mx-auto flex w-full max-w-280 flex-col items-center gap-9 px-6">
          <h2 className="tablet:text-[32px] text-ink text-center font-serif text-[26px] leading-[1.15] font-normal tracking-[-0.01em]">
            Behind the logo.
          </h2>
          <Reveal>
            <div className="tablet:w-116.5 tablet:h-69 relative mx-auto h-47.5 w-75">
              <div className="absolute inset-0 flex items-center justify-center">
                <IkigaiMark className="tablet:w-50 tablet:h-50 h-32.5 w-32.5" />
              </div>
              <span
                className="tablet:text-[11.5px] absolute top-0.5 left-1/2 -translate-x-1/2 font-mono text-[9px] font-medium tracking-[0.08em] whitespace-nowrap uppercase"
                style={{ color: "#A98420" }}
              >
                What you love
              </span>
              <span
                className="tablet:w-29.5 tablet:text-[11.5px] absolute top-1/2 right-0 w-21.25 -translate-y-1/2 text-left font-mono text-[9px] leading-[1.4] font-medium tracking-[0.08em] uppercase"
                style={{ color: "#BE5C8C" }}
              >
                What you&apos;re good at
              </span>
              <span
                className="tablet:text-[11.5px] absolute bottom-0.5 left-1/2 -translate-x-1/2 font-mono text-[9px] font-medium tracking-[0.08em] whitespace-nowrap uppercase"
                style={{ color: "#4B82AB" }}
              >
                What the world needs
              </span>
              <span
                className="tablet:w-29.5 tablet:text-[11.5px] absolute top-1/2 left-0 w-21.25 -translate-y-1/2 text-right font-mono text-[9px] leading-[1.4] font-medium tracking-[0.08em] uppercase"
                style={{ color: "#4C9A6A" }}
              >
                What you&apos;re paid for
              </span>
            </div>
          </Reveal>
          <div className="max-w-155 text-center">
            <div className="tablet:text-[17px] tablet:leading-[1.7] text-body flex flex-col gap-4.5 text-left text-[15px] leading-relaxed">
              <p>
                The logo comes from <em>ikigai</em>, a Japanese concept for a
                life worth living, the reason you get up in the morning.
                It&apos;s pictured as four overlapping circles: what you love,
                what you&apos;re good at, what the world needs, and what you can
                be paid for. Ikigai is the small space in the center where all
                four meet.
              </p>
              <p>
                I used that diagram as the blueprint for the mark, and the
                balance it describes is one I try to keep in my work.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-border border-t">
        <div className="tablet:px-10 tablet:py-11 mx-auto flex w-full max-w-280 items-center justify-between px-6 py-8">
          <span className="tablet:text-[12.5px] text-faint font-mono text-[11px]">
            © 2026 Amy Kwak
          </span>
          <div className="tablet:gap-6 tablet:text-[12.5px] text-faint flex gap-4 font-mono text-[11px]">
            <a
              className="link-draw"
              href="https://github.com/amyKwak"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              className="link-draw"
              href="https://www.linkedin.com/in/amykwak/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a className="link-draw" href="mailto:amykwak26@gmail.com">
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
