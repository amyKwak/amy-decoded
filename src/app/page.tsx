import Link from "next/link";
import { IkigaiMark } from "../components/IkigaiMark";
import { Reveal } from "../components/Reveal";

export default function HomePage() {
  return (
    <div className="flex h-dvh flex-col">
      <div className="tablet:px-10 relative mx-auto flex h-full w-full max-w-[1120px] flex-col px-6">
        <nav className="tablet:flex tablet:right-10 text-ink absolute top-7.5 right-6 z-10 hidden gap-7 text-[15px]">
          <Link href="/about" className="link-draw">
            About
          </Link>
          <Link href="/projects" className="link-draw">
            Projects
          </Link>
        </nav>

        <section className="tablet:justify-center tablet:pb-0 flex min-h-0 flex-1 flex-col items-center justify-end pb-32 text-center">
          <Reveal>
            <IkigaiMark className="tablet:w-24 tablet:h-24 tablet:mb-7.5 mb-6 h-18 w-18" />
          </Reveal>
          <Reveal delay={80}>
            <h1 className="tablet:text-[60px] text-ink tablet:mb-5.5 mb-4 font-serif text-[42px] leading-[1.05] font-normal tracking-[-0.01em]">
              Amy Kwak
            </h1>
          </Reveal>
          <Reveal delay={160} className="flex flex-col items-center">
            <p className="tablet:text-[18px] tablet:leading-[1.6] text-body tablet:mb-10 mb-8 max-w-[520px] text-[15px] leading-relaxed">
              I build web apps end to end. Polished interfaces on the front,
              solid systems behind them, shipped fast and built to last.
            </p>

            <nav className="tablet:hidden mb-7 flex flex-col items-center gap-5.5">
              <Link href="/about" className="text-ink font-serif text-2xl">
                About
              </Link>
              <Link href="/projects" className="text-ink font-serif text-2xl">
                Projects
              </Link>
            </nav>

            <a
              href="/Amy-Kwak-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink border-border-btn inline-flex items-center gap-2 border-b pb-[3px] text-[15px] font-semibold"
            >
              Resume
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 3v12" />
                <path d="M7 10l5 5 5-5" />
                <path d="M4 19h16" />
              </svg>
            </a>
          </Reveal>
        </section>

        <div className="tablet:text-[12.5px] text-faint absolute right-0 bottom-7.5 left-0 flex justify-center gap-6.5 px-6 font-mono text-[12.5px]">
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
    </div>
  );
}
