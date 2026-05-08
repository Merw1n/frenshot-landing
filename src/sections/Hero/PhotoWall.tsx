"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

const BG = "rgb(11,11,15)";

/** 12 items cycling through picsum */
export const HERO_PHOTO_WALL_ITEMS: HeroPhotoWallItem[] = Array.from(
  { length: 12 },
  (_, i) => ({
    id: `hero-wall-${i + 1}`,
    photo: `https://picsum.photos/id/${i + 1}/200/300`,
    rating: `${7 + (i % 3)}.${i % 9}`,
    fren: ["nym", "kira", "d3v", "mio", "jax", "eli", "noa", "sol"][i % 8]!,
  }),
);

const MOBILE_ITEMS = HERO_PHOTO_WALL_ITEMS.slice(0, 6);

// [durationSec, reverseDirection, translateOffset]
const ROW_CONFIG = [
  { durationSec: 36, reverse: false, offset: "0%" },
  { durationSec: 56, reverse: true,  offset: "5%" },
  { durationSec: 42, reverse: false, offset: "0%" },
] as const;

export type HeroPhotoWallItem = {
  id: string;
  photo: string;
  rating: string;
  fren: string;
};

export type PhotoCardProps = {
  photo: string;
  rating: string;
  fren: string;
  /** First few cards are priority-loaded */
  priority?: boolean;
  rotateDeg?: number;
  className?: string;
};

export function PhotoCard({
  photo,
  rating,
  fren,
  priority = false,
  rotateDeg = 3.5,
  className,
}: PhotoCardProps) {
  return (
    <motion.div
      className={["group relative w-[128px] shrink-0 md:w-[154px]", className]
        .filter(Boolean)
        .join(" ")}
      style={{ rotate: rotateDeg }}
      whileHover={{
        scale: 1.1,
        rotate: 0,
        zIndex: 30,
        transition: { type: "spring", stiffness: 400, damping: 25 },
      }}
    >
      <div
        className="relative aspect-[4/5] overflow-hidden rounded-[14px] border border-white/[0.07]
          shadow-[0_4px_24px_rgba(0,0,0,0.6)]
          transition-shadow duration-300
          group-hover:shadow-[0_0_0_1.5px_rgba(0,226,226,0.4),0_0_40px_rgba(0,226,226,0.14),0_8px_32px_rgba(0,0,0,0.7)]"
      >
        <Image
          src={photo}
          alt=""
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
          sizes="(max-width: 767px) 42vw, 168px"
          priority={priority}
          unoptimized
        />

        {/* Bottom overlay */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent px-2.5 pb-2.5 pt-12">
          <p className="truncate text-[9px] font-semibold uppercase tracking-[0.12em] text-white/50">
            @{fren}
          </p>
          <p className="mt-[3px] text-[11px] font-bold leading-none tabular-nums text-[#00E2E2]">
            ★ {rating}
          </p>
        </div>

        {/* Cyan glow ring on hover (via CSS group-hover) */}
        <div
          className="pointer-events-none absolute inset-0 rounded-[14px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            boxShadow: "inset 0 0 0 1px rgba(0,226,226,0.3)",
          }}
        />
      </div>
    </motion.div>
  );
}

function tiltForGlobalIndex(index: number): number {
  return index % 2 === 0 ? 3.5 : -3.5;
}

// ─── Marquee Row ──────────────────────────────────────────────────────────────

function MarqueeRow({
  items,
  globalIndexStart,
  durationSec,
  reverse = false,
  translateX,
}: {
  items: HeroPhotoWallItem[];
  globalIndexStart: number;
  durationSec: number;
  reverse?: boolean;
  translateX?: string;
}) {
  const gap = "flex shrink-0 gap-3 md:gap-4";
  const animateX = reverse ? ["-50%", "0%"] : ["0%", "-50%"];

  return (
    <div
      className="overflow-hidden"
      style={{
        transform: translateX ? `translateX(${translateX})` : undefined,
        maskImage:
          "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)",
      }}
    >
      <motion.div
        className="flex w-max"
        animate={{ x: animateX }}
        transition={{ duration: durationSec, repeat: Infinity, ease: "linear" }}
      >
        {/* first set */}
        <div className={gap}>
          {items.map((item, rowIdx) => {
            const gi = globalIndexStart + rowIdx;
            return (
              <PhotoCard
                key={item.id}
                photo={item.photo}
                rating={item.rating}
                fren={item.fren}
                priority={gi < 3}
                rotateDeg={tiltForGlobalIndex(gi)}
              />
            );
          })}
        </div>
        {/* duplicate for seamless loop */}
        <div className={gap} aria-hidden>
          {items.map((item, rowIdx) => {
            const gi = globalIndexStart + rowIdx;
            return (
              <PhotoCard
                key={`${item.id}-dup`}
                photo={item.photo}
                rating={item.rating}
                fren={item.fren}
                priority={false}
                rotateDeg={tiltForGlobalIndex(gi)}
              />
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}

// ─── Mobile marquee ───────────────────────────────────────────────────────────

function MobileMarquee() {
  return (
    <div className="relative md:hidden">
      {/* dark veil */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background: `linear-gradient(180deg, ${BG} 0%, rgba(11,11,15,0.45) 35%, rgba(11,11,15,0.45) 65%, ${BG} 100%)`,
        }}
        aria-hidden
      />
      <div
        className="relative z-0 overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)",
        }}
      >
        <motion.div
          className="flex w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 52, repeat: Infinity, ease: "linear" }}
        >
          <div className="flex shrink-0 gap-3">
            {MOBILE_ITEMS.map((item, i) => (
              <PhotoCard
                key={item.id}
                photo={item.photo}
                rating={item.rating}
                fren={item.fren}
                priority={i < 3}
                rotateDeg={tiltForGlobalIndex(i)}
              />
            ))}
          </div>
          <div className="flex shrink-0 gap-3" aria-hidden>
            {MOBILE_ITEMS.map((item, i) => (
              <PhotoCard
                key={`${item.id}-m-dup`}
                photo={item.photo}
                rating={item.rating}
                fren={item.fren}
                priority={false}
                rotateDeg={tiltForGlobalIndex(i)}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

// ─── Desktop 3-row grid marquee ───────────────────────────────────────────────

function DesktopGridMarquee() {
  const rows: HeroPhotoWallItem[][] = [
    HERO_PHOTO_WALL_ITEMS.slice(0, 4),
    HERO_PHOTO_WALL_ITEMS.slice(4, 8),
    HERO_PHOTO_WALL_ITEMS.slice(8, 12),
  ];

  return (
    <div className="hidden md:flex md:h-full md:flex-col md:justify-center md:gap-6 md:py-10">
      {rows.map((rowItems, rowIdx) => (
        <MarqueeRow
          key={rowIdx}
          items={rowItems}
          globalIndexStart={rowIdx * 4}
          durationSec={ROW_CONFIG[rowIdx]!.durationSec}
          reverse={ROW_CONFIG[rowIdx]!.reverse}
          translateX={ROW_CONFIG[rowIdx]!.offset !== "0%" ? ROW_CONFIG[rowIdx]!.offset : undefined}
        />
      ))}
    </div>
  );
}

// ─── Public export ────────────────────────────────────────────────────────────

export function PhotoWall() {
  const reduce = useReducedMotion();

  if (reduce) {
    const rows: HeroPhotoWallItem[][] = [
      HERO_PHOTO_WALL_ITEMS.slice(0, 4),
      HERO_PHOTO_WALL_ITEMS.slice(4, 8),
      HERO_PHOTO_WALL_ITEMS.slice(8, 12),
    ];
    return (
      <div className="relative min-h-[200px] md:min-h-[520px]" aria-hidden>
        {/* mobile: single row + veil */}
        <div className="relative md:hidden">
          <div
            className="pointer-events-none absolute inset-0 z-[1] rounded-2xl bg-[rgb(11,11,15)]/55"
            aria-hidden
          />
          <div className="relative z-0 flex gap-3 overflow-x-auto pb-2">
            {MOBILE_ITEMS.map((item, i) => (
              <PhotoCard
                key={item.id}
                photo={item.photo}
                rating={item.rating}
                fren={item.fren}
                priority={i < 3}
                rotateDeg={tiltForGlobalIndex(i)}
              />
            ))}
          </div>
        </div>

        {/* desktop: 3×4 static grid */}
        <div className="relative z-0 hidden md:flex md:flex-col md:gap-5">
          {rows.map((rowItems, rowIdx) => (
            <div
              key={rowIdx}
              className={rowIdx === 1 ? "md:translate-x-[5%]" : undefined}
            >
              <div className="flex flex-wrap justify-start gap-3 md:gap-4">
                {rowItems.map((item, j) => {
                  const gi = rowIdx * 4 + j;
                  return (
                    <PhotoCard
                      key={item.id}
                      photo={item.photo}
                      rating={item.rating}
                      fren={item.fren}
                      priority={gi < 3}
                      rotateDeg={tiltForGlobalIndex(gi)}
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <OverlayFades />
      </div>
    );
  }

  return (
    <motion.div
      className="absolute inset-0 z-10 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.4, ease: "easeOut", delay: 0.5 }}
      aria-hidden
    >
      {/* Mobile: full-width thin strip with dark veil */}
      <MobileMarquee />

      {/* Desktop: right-side panel only — starts from ~38% so headline stays clear */}
      <div className="absolute bottom-0 right-0 top-0 hidden w-[62%] md:block">
        <DesktopGridMarquee />

        {/* Gradient fades: left, top, bottom, right */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-72"
          style={{ background: `linear-gradient(to right, ${BG} 15%, transparent 100%)` }}
        />
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-44"
          style={{ background: `linear-gradient(to bottom, ${BG} 10%, transparent 100%)` }}
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-52"
          style={{ background: `linear-gradient(to top, ${BG} 10%, transparent 100%)` }}
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-24"
          style={{ background: `linear-gradient(to left, ${BG} 0%, transparent 100%)` }}
        />
      </div>
    </motion.div>
  );
}

function OverlayFades() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-10"
      style={{
        background: `linear-gradient(180deg, rgba(11,11,15,.4) 0%, rgba(11,11,15,.82) 100%)`,
      }}
      aria-hidden
    />
  );
}
