"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { IkigaiMark } from "./IkigaiMark";

// How far the page scrolls before the nav condenses into the dark pill.
const COMPACT_AFTER = 80;

const MENU_LINKS = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
];

// The phone menu unfolds out of the nav pill and folds back into it.
// "closing" keeps it on screen while the fold animation plays.
type MenuState = "closed" | "open" | "closing";

// The pill's outline as a clip-path, so the menu can grow out of it.
function pillClip(pill: HTMLElement | null) {
  const r = pill?.getBoundingClientRect();
  if (!r) return "inset(0px round 0px)";
  return `inset(${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px round ${r.height / 2}px)`;
}

export function SiteHeader({ active }: { active?: "about" | "projects" }) {
  const [menu, setMenu] = useState<MenuState>("closed");
  const [menuFrom, setMenuFrom] = useState("inset(0px round 0px)");
  const [compact, setCompact] = useState(false);
  const pillRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Folds the menu back into the pill (or simply hides it when the visitor
  // prefers reduced motion, where no animation would end).
  const closeMenu = () => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setMenu("closed");
      return;
    }
    setMenuFrom(pillClip(pillRef.current));
    setMenu("closing");
  };

  const openMenu = () => {
    setMenuFrom(pillClip(pillRef.current));
    setMenu("open");
  };

  // While open: lock page scroll, move focus in, close on Escape.
  // When fully closed again, hand focus back to the Menu button.
  useEffect(() => {
    if (menu === "closed") return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    if (menu === "open") closeButtonRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setMenu("closed");
      } else {
        setMenuFrom(pillClip(pillRef.current));
        setMenu("closing");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [menu]);

  // Backstop for the fold: if animationend never fires (the tab is in the
  // background, or the viewport crossed to desktop mid-fold), finish anyway.
  useEffect(() => {
    if (menu !== "closing") return;
    const timer = setTimeout(() => setMenu("closed"), 450);
    return () => clearTimeout(timer);
  }, [menu]);

  const wasOpen = useRef(false);
  useEffect(() => {
    if (menu === "closed" && wasOpen.current) menuButtonRef.current?.focus();
    wasOpen.current = menu !== "closed";
  }, [menu]);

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
          ref={pillRef}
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
            ref={menuButtonRef}
            onClick={openMenu}
            aria-expanded={menu === "open"}
            aria-controls="site-menu"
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

      {menu !== "closed" && (
        <div
          id="site-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          data-state={menu === "open" ? "open" : "closed"}
          style={{ "--menu-from": menuFrom } as CSSProperties}
          onAnimationEnd={(e) => {
            if (e.target === e.currentTarget && menu === "closing")
              setMenu("closed");
          }}
          className="site-menu tablet:hidden bg-ink text-ivory fixed inset-0 z-50 flex flex-col"
        >
          <div className="site-menu-content flex flex-1 flex-col">
            <div className="flex items-center justify-between px-6 pt-4">
              <Link
                href="/"
                onClick={closeMenu}
                className="flex items-center gap-2.5"
              >
                <IkigaiMark className="h-7 w-7" />
                <span className="font-serif text-base">Amy Kwak</span>
              </Link>
              <button
                ref={closeButtonRef}
                onClick={closeMenu}
                className="flex h-9 items-center gap-1.75 rounded-full border border-white/20 bg-white/8 px-3.5 font-mono text-xs"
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
                  aria-hidden
                >
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <nav
              aria-label="Main"
              className="flex flex-1 flex-col justify-center px-8"
            >
              {MENU_LINKS.map((link, row) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  aria-current={
                    active && link.href === `/${active}` ? "page" : undefined
                  }
                  className="flex items-baseline gap-4 border-b border-white/12 py-3"
                >
                  <span
                    aria-hidden
                    className="site-menu-fade text-faint font-mono text-xs"
                    style={{ "--d": `${200 + row * 90}ms` } as CSSProperties}
                  >
                    0{row + 1}
                  </span>
                  <span className="sr-only">{link.label}</span>
                  <span
                    aria-hidden
                    className="font-serif text-[44px] leading-[1.1]"
                  >
                    {[...link.label].map((letter, i) => (
                      <span key={i} className="site-menu-letter">
                        <span
                          style={
                            {
                              "--d": `${240 + row * 90 + i * 18}ms`,
                            } as CSSProperties
                          }
                        >
                          {letter}
                        </span>
                      </span>
                    ))}
                  </span>
                </Link>
              ))}
            </nav>

            <div
              className="site-menu-fade text-faint flex gap-6 px-8 pb-10 font-mono text-xs"
              style={{ "--d": "480ms" } as CSSProperties}
            >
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
        </div>
      )}
    </>
  );
}
