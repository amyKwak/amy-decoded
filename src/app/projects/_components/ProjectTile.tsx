"use client";

import { useEffect, useRef, useState } from "react";

export type Project = {
  name: string;
  description: string;
  url: string;
  image: string;
  /** Optional art for phones, when the desktop art crowds a narrow tile. */
  mobileImage?: string;
  alt: string;
  /** A slightly stronger outline, for art whose background is close to the page's. */
  outlined?: boolean;
  /** Optional short muted loop (6–12s, under ~2 MB, e.g. /projects/meme.mp4). */
  video?: string;
};

// A media-led project card. With a video, the loop plays on hover (mouse)
// or while the card is mostly on screen (touch); without one, the card art
// eases in on hover. Motion stops under prefers-reduced-motion.
export function ProjectTile({ project }: { project: Project }) {
  const external = project.url.startsWith("http");
  const tileRef = useRef<HTMLAnchorElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const play = () => {
    const video = videoRef.current;
    if (!video || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    video
      .play()
      .then(() => setPlaying(true))
      .catch(() => {});
  };
  const pause = () => {
    videoRef.current?.pause();
    setPlaying(false);
  };

  // Touch screens have no hover, so play while the card is in view instead.
  useEffect(() => {
    if (!project.video || !matchMedia("(hover: none)").matches) return;
    const el = tileRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? play() : pause()),
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [project.video]);

  return (
    <a
      ref={tileRef}
      href={project.url}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onMouseEnter={project.video ? play : undefined}
      onMouseLeave={project.video ? pause : undefined}
      className="group ease-calm block transition-transform duration-300 active:scale-[0.99] motion-reduce:transition-none"
    >
      <div
        className={`bg-surface tablet:rounded-[20px] relative aspect-[640/380] overflow-hidden rounded-2xl border ${
          project.outlined ? "border-border-btn" : "border-border-soft"
        }`}
      >
        <picture className="contents">
          {project.mobileImage && (
            <source media="(max-width: 767px)" srcSet={project.mobileImage} />
          )}
          <img
            src={project.image}
            alt={project.alt}
            className="ease-calm h-full w-full object-cover transition-transform duration-1100 group-hover:scale-[1.045] motion-reduce:transition-none"
          />
        </picture>
        {project.video && (
          <video
            ref={videoRef}
            src={project.video}
            poster={project.image}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${playing ? "opacity-100" : "opacity-0"}`}
          />
        )}
        <span className="bg-ink/85 text-ivory ease-calm pointer-events-none absolute bottom-4 left-4 flex h-9 translate-y-2 items-center gap-2 rounded-full px-3.5 font-mono text-xs opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transition-none">
          {project.video && (
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden
            >
              <path d="M8 5.5v13l10.5-6.5z" />
            </svg>
          )}
          {project.video
            ? "Playing preview"
            : external
              ? "Visit site"
              : "Open project"}
        </span>
      </div>

      <div className="tablet:mt-5.5 mt-4 flex items-baseline justify-between gap-4">
        <h2 className="text-ink tablet:text-[28px] font-serif text-[23px] font-normal tracking-[-0.01em]">
          {project.name}
        </h2>
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
          className={`text-ink ease-calm shrink-0 transition-transform duration-500 motion-reduce:transition-none ${
            external
              ? "group-hover:translate-x-1 group-hover:-translate-y-1"
              : "group-hover:translate-x-1.5"
          }`}
        >
          {external ? (
            <>
              <path d="M7 17L17 7" />
              <path d="M8 7h9v9" />
            </>
          ) : (
            <>
              <path d="M4 12h15" />
              <path d="M13 6l6 6-6 6" />
            </>
          )}
        </svg>
      </div>
      <p className="text-muted tablet:text-[15px] tablet:leading-[1.65] mt-2 max-w-130 text-[14px] leading-relaxed">
        {project.description}
      </p>
    </a>
  );
}
