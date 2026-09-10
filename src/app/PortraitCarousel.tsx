"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { i18n, type Locale } from "@/lib/i18n";

const PORTRAITS = [
  { year: 2026, src: "/portrait-2026.jpg" },
  { year: 2021, src: "/avatar-new.png" },
] as const;

export default function PortraitCarousel({ locale, children }: { locale: Locale; children: ReactNode }) {
  const [year, setYear] = useState<2026 | 2021>(2026);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const archiveImage = useRef<HTMLImageElement>(null);
  const reducedMotion = useReducedMotion();
  const t = i18n[locale];
  const rotating = playing && !reducedMotion;

  useEffect(() => {
    if (!rotating || hovered) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const update = () => {
      clearInterval(timer);
      if (!document.hidden) {
        timer = setInterval(() => {
          if (archiveImage.current?.complete && archiveImage.current.naturalWidth > 0) {
            setYear((current) => current === 2026 ? 2021 : 2026);
          }
        }, 6000);
      }
    };
    update();
    document.addEventListener("visibilitychange", update);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, [rotating, hovered]);

  return (
    <figure
      className="lg:col-span-5 w-full max-w-md mx-auto lg:max-w-none"
      aria-label={t.portrait_carousel}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={(event) => { if (event.target.matches(":focus-visible")) setPlaying(false); }}
    >
      <div className="relative aspect-[4/5] bg-zinc-900 rounded-2xl">
        <div id="portrait" className="absolute inset-0 overflow-hidden rounded-2xl" data-year={year}>
          {PORTRAITS.map((portrait) => (
            <Image
              key={portrait.year}
              src={portrait.src}
              alt={`${t.portrait_alt} — ${portrait.year}`}
              aria-hidden={portrait.year !== year}
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className={`portrait-slide object-cover object-top ${portrait.year === year ? "is-active" : ""}`}
              priority={portrait.year === 2026}
              loading={portrait.year === 2021 ? "eager" : undefined}
              ref={portrait.year === 2021 ? archiveImage : undefined}
            />
          ))}
        </div>
        {children}
      </div>
      <figcaption className="flex flex-wrap items-center justify-between gap-3 pt-4 text-sm text-zinc-400">
        <span aria-live={rotating ? "off" : "polite"}>{t.portrait_label} · {year}</span>
        <div className="flex items-center gap-2">
          {!reducedMotion && (
            <button type="button" onClick={() => setPlaying((value) => !value)} aria-label={rotating ? t.portrait_pause : t.portrait_play} title={rotating ? t.portrait_pause : t.portrait_play} className="w-10 h-10 flex items-center justify-center rounded-full border border-zinc-800 hover:text-white">
              {rotating ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
          )}
          <div className="flex gap-1 rounded-full border border-zinc-800 p-1" role="group" aria-label={t.portrait_select}>
            {PORTRAITS.map((portrait) => (
              <button key={portrait.year} type="button" aria-pressed={year === portrait.year} aria-controls="portrait" onClick={() => { setYear(portrait.year); setPlaying(false); }} className={`px-4 min-h-10 rounded-full transition-colors ${year === portrait.year ? "bg-white text-black" : "hover:text-white"}`}>
                {portrait.year}
              </button>
            ))}
          </div>
        </div>
      </figcaption>
    </figure>
  );
}
