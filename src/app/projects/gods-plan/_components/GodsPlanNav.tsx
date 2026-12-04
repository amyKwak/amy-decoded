import Link from "next/link";
import { GodsPlanLogo } from "./GodsPlanLogo";
import { focusRing } from "./ui";

const LOBBY = "/projects/gods-plan";

const icon = {
  home: <path d="M3 9.5 10 4l7 5.5V16a1 1 0 0 1-1 1h-3.5v-4.5h-5V17H4a1 1 0 0 1-1-1V9.5Z" />,
  search: (
    <>
      <circle cx="9" cy="9" r="5.5" />
      <path d="m13 13 4 4" />
    </>
  ),
  help: (
    <>
      <circle cx="10" cy="10" r="7.5" />
      <path d="M7.8 7.8a2.3 2.3 0 1 1 3.2 2.1c-.6.3-1 .8-1 1.5v.3M10 14.4v.1" />
    </>
  ),
};

const link = `text-gp-dusk hover:text-gp-ink inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full px-3 text-[15px] font-semibold transition hover:bg-white/70 ${focusRing}`;

/** The top bar on a game's page: the God's Plan logo, then the ways around. */
export function GodsPlanNav() {
  const items = [
    { href: LOBBY, label: "Home", icon: icon.home },
    { href: `${LOBBY}#search`, label: "Search", icon: icon.search },
    { href: "#how-to-play", label: "How to play", icon: icon.help },
  ];

  return (
    <header className="tablet:px-10 mx-auto w-full max-w-300 px-4 pt-4">
      <nav aria-label="God's Plan" className="flex items-center justify-between gap-2">
        <Link href={LOBBY} className={`-ml-1 rounded-xl p-1 ${focusRing}`}>
          <GodsPlanLogo size="sm" />
        </Link>
        <ul className="flex items-center">
          {items.map((item) => (
            <li key={item.label}>
              <a href={item.href} className={link}>
                <svg
                  aria-hidden="true"
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {item.icon}
                </svg>
                <span className="max-[520px]:sr-only">{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
