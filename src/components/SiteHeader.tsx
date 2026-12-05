"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { IkigaiMark } from "./IkigaiMark";

// How far the page scrolls before the nav condenses into the dark pill.
const COMPACT_AFTER = 80;

export function SiteHeader({ active }: { active?: "about" | "projects" }) {
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > COMPACT_AFTER);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass = (page: "about" | "projects") =>
    `link-draw ${active === page ? "font-semibold" : compact ? "text-ivory/70" : "text-faint"}`;

  return (
    <>
      {/* Holds the space the old in-flow header took, so pages keep their layout. */}
      <div aria-hidden className="tablet:h-[81px] h-[69px] shrink-0" />

      <header className="tablet:top-5 pointer-events-none fixed inset-x-0 top-3 z-40 flex justify-center px-4">
        <div
          className={`ease-calm pointer-events-auto flex items-center rounded-full border whitespace-nowrap backdrop-blur-md transition-all duration-600 motion-reduce:transition-none ${
            compact
              ? "tablet:gap-4 bg-ink/92 text-ivory gap-3 border-transparent py-1.5 pr-1.5 pl-3 shadow-[0_10px_30px_rgba(38,35,43,0.22)]"
              : "tablet:gap-9 bg-surface/80 text-ink border-border-soft tablet:py-2 tablet:pr-2 tablet:pl-4 gap-5 py-1.5 pr-1.5 pl-3.5"
          }`}
        >
          <Link
            href="/"
            aria-label="Amy Kwak, home"
            className="flex items-center"
          >
            <IkigaiMark className="h-7 w-7" />
            <span
              className={`tablet:text-lg ease-calm overflow-hidden font-serif text-base transition-all duration-600 motion-reduce:transition-none ${
                compact
                  ? "ml-0 max-w-0 opacity-0"
                  : "ml-2.5 max-w-32 opacity-100"
              }`}
            >
              Amy Kwak
            </span>
          </Link>

          <nav
            aria-label="Main"
            className={`tablet:flex ease-calm hidden items-center text-[15px] transition-all duration-600 ${compact ? "gap-5" : "gap-6.5"}`}
          >
            <Link href="/about" className={linkClass("about")}>
              About
            </Link>
            <Link href="/projects" className={linkClass("projects")}>
              Projects
            </Link>
          </nav>

          <a
            href="/Amy-Kwak-Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={`tablet:flex ease-calm hidden h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-[background-color,color,translate] duration-300 hover:-translate-y-0.5 ${
              compact ? "bg-ivory text-ink" : "bg-ink text-ivory"
            }`}
          >
            Resume
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M12 3v12" />
              <path d="M7 10l5 5 5-5" />
              <path d="M4 19h16" />
            </svg>
          </a>

          <button
            onClick={() => setOpen(true)}
            className={`tablet:hidden flex h-9 items-center gap-1.75 rounded-full border px-3.5 font-mono text-xs transition-colors duration-300 ${
              compact
                ? "text-ivory border-white/20 bg-white/8"
                : "bg-surface border-border-btn text-ink"
            }`}
          >
            Menu
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </header>

      {open && (
        <div className="tablet:hidden bg-ink fixed inset-0 z-50 flex flex-col">
          <div className="flex items-center justify-between px-6 pt-5">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5"
            >
              <IkigaiMark className="h-6.5 w-6.5" />
              <span className="text-ivory font-serif text-base">Amy Kwak</span>
            </Link>
            <button
              onClick={() => setOpen(false)}
              className="text-ivory flex items-center gap-1.75 rounded-full border border-white/20 bg-white/8 px-3.5 py-2 font-mono text-xs"
            >
              Close
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          <nav className="flex flex-1 flex-col justify-center px-10">
            <Link
              href="/about"
              onClick={() => setOpen(false)}
              className="text-ivory border-b border-white/12 py-2.5 font-serif text-[38px]"
            >
              About
            </Link>
            <Link
              href="/projects"
              onClick={() => setOpen(false)}
              className="text-ivory border-b border-white/12 py-2.5 font-serif text-[38px]"
            >
              Projects
            </Link>
          </nav>
          <div className="text-faint flex gap-6 px-10 pb-10 font-mono text-xs">
            <a
              href="https://github.com/amyKwak"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/amykwak/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a href="mailto:amykwak26@gmail.com">Email</a>
          </div>
        </div>
      )}
    </>
  );
}
