"use client"

import {
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  useCallback,
  useId,
  useMemo,
  useRef,
  useState,
} from "react"
import Image from "next/image"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { useTranslations } from "next-intl"

import { ratingReward } from "@/lib/ratingFormula"

const DEFAULT_CONSENSUS = 7.9
const NEAR_CONSENSUS_EPS = 0.4
const DEMO_PHOTO = "https://picsum.photos/id/137/560/700"

const SHADOW_IDLE =
  "0 0 0 1px rgba(0,226,226,0.06), 0 12px 40px rgba(0,0,0,0.4)"
const SHADOW_NEAR =
  "0 0 0 2px rgba(0,226,226,0.55), 0 0 60px rgba(0,226,226,0.18), 0 12px 40px rgba(0,0,0,0.4)"

const TICK_VALUES = [0, 2, 4, 6, 8, 10]

type Props = {
  consensus?: number
}

const clampStepped = (raw: number): number => {
  const v = Math.min(10, Math.max(0, raw))
  return Math.round(v * 10) / 10
}

type SliderProps = {
  id: string
  value: number
  onChange: (v: number) => void
  ariaLabel: string
}

const RatingSlider = ({ id, value, onChange, ariaLabel }: SliderProps) => {
  const trackRef = useRef<HTMLDivElement>(null)

  const setFromClientX = useCallback(
    (clientX: number) => {
      const el = trackRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const ratio = (clientX - rect.left) / Math.max(rect.width, 1)
      onChange(clampStepped(ratio * 10))
    },
    [onChange],
  )

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    trackRef.current?.setPointerCapture(e.pointerId)
    setFromClientX(e.clientX)
  }

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!trackRef.current?.hasPointerCapture(e.pointerId)) return
    setFromClientX(e.clientX)
  }

  const handlePointerRelease = (e: ReactPointerEvent<HTMLDivElement>) => {
    try {
      trackRef.current?.releasePointerCapture(e.pointerId)
    } catch {
      /* ignore duplicate release */
    }
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    let next = value
    if (e.key === "ArrowRight" || e.key === "ArrowUp") next = clampStepped(value + 0.1)
    else if (e.key === "ArrowLeft" || e.key === "ArrowDown") next = clampStepped(value - 0.1)
    else if (e.key === "Home") next = 0
    else if (e.key === "End") next = 10
    else return
    e.preventDefault()
    if (next !== value) onChange(next)
  }

  const pct = (value / 10) * 100

  return (
    <div className="w-full space-y-1.5">
      <div className="flex items-center justify-between px-0.5">
        <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--fg-muted)]">
          Your rating
        </span>
        <span className="font-mono text-sm font-bold tabular-nums text-[var(--brand-cyan)]">
          {value.toFixed(1)}
          <span className="ml-1 text-[10px] font-normal text-[var(--fg-muted)]">/ 10</span>
        </span>
      </div>

      {/* Track container */}
      <div
        id={id}
        ref={trackRef}
        role="slider"
        tabIndex={0}
        aria-label={ariaLabel}
        aria-valuemin={0}
        aria-valuemax={10}
        aria-valuenow={value}
        aria-valuetext={value.toFixed(1)}
        aria-orientation="horizontal"
        className="relative h-11 w-full cursor-pointer touch-none select-none rounded-full outline-none"
        style={{ touchAction: "none" }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerRelease}
        onPointerCancel={handlePointerRelease}
        onKeyDown={handleKeyDown}
      >
        {/* Track pill */}
        <div className="pointer-events-none absolute inset-x-0 top-1/2 h-2.5 -translate-y-1/2 overflow-hidden rounded-full bg-white/[0.06] ring-1 ring-white/[0.07]">
          <div
            className="absolute inset-y-0 left-0 rounded-full"
            style={{
              width: `${pct}%`,
              background:
                "linear-gradient(90deg, rgba(0,226,226,0.25) 0%, rgba(0,226,226,0.85) 100%)",
            }}
          />
        </div>

        {/* Tick marks */}
        <div className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 items-center justify-between">
          {TICK_VALUES.map((t) => (
            <div
              key={t}
              className="h-3 w-px rounded-full transition-colors duration-150"
              style={{
                background: value >= t ? "rgba(0,226,226,0.45)" : "rgba(255,255,255,0.08)",
              }}
            />
          ))}
        </div>

        {/* Thumb — large touch target, small visual */}
        <div
          className="pointer-events-none absolute top-1/2 z-10 h-11 w-11 -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${pct}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-5 w-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[var(--brand-cyan)] bg-[var(--bg-elev)] shadow-[0_0_14px_rgba(0,226,226,0.45),0_2px_6px_rgba(0,0,0,0.5)]">
            <div className="h-1.5 w-1.5 rounded-full bg-[var(--brand-cyan)]" />
          </div>
        </div>
      </div>

      {/* Tick labels */}
      <div className="flex items-center justify-between px-0.5">
        {TICK_VALUES.map((t) => (
          <span
            key={t}
            className="font-mono text-[10px] tabular-nums transition-colors duration-150"
            style={{
              color:
                Math.abs(value - t) < 0.6
                  ? "var(--brand-cyan)"
                  : "rgba(255,255,255,0.18)",
            }}
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}

export const RatingPlayground = ({ consensus = DEFAULT_CONSENSUS }: Props) => {
  const t = useTranslations("rating")
  const reduce = useReducedMotion()
  const [value, setValue] = useState(7.5)
  const sliderId = useId()
  const reward = useMemo(() => ratingReward(value, consensus), [value, consensus])
  const nearConsensus = Math.abs(value - consensus) <= NEAR_CONSENSUS_EPS

  const rewardStyle =
    reward >= 16
      ? {
          color: "var(--brand-cyan)",
          background: "rgba(0,226,226,0.07)",
          boxShadow: "inset 0 0 0 1px rgba(0,226,226,0.18)",
        }
      : reward >= 10
        ? {
            color: "var(--brand-lavender)",
            background: "rgba(184,126,255,0.07)",
            boxShadow: "inset 0 0 0 1px rgba(184,126,255,0.18)",
          }
        : reward >= 5
          ? {
              color: "#FFB23F",
              background: "rgba(255,178,63,0.07)",
              boxShadow: "inset 0 0 0 1px rgba(255,178,63,0.18)",
            }
          : {
              color: "rgba(255,255,255,0.35)",
              background: "rgba(255,255,255,0.04)",
              boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.08)",
            }

  const statsRow = (
    <div className="grid grid-cols-3 gap-2">
      {/* Your pick */}
      <div className="flex flex-col items-center gap-1 rounded-[var(--radius-sm)] bg-white/[0.04] px-2 py-2.5 ring-1 ring-white/[0.07]">
        <span className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[var(--fg-muted)]">
          {t("sliderLabel")}
        </span>
        <span className="font-mono text-lg font-bold tabular-nums leading-none text-[var(--fg)]">
          {value.toFixed(1)}
        </span>
      </div>

      {/* Consensus */}
      <div
        className="flex flex-col items-center gap-1 rounded-[var(--radius-sm)] px-2 py-2.5"
        style={{
          background: "rgba(184,126,255,0.06)",
          boxShadow: "inset 0 0 0 1px rgba(184,126,255,0.16)",
        }}
      >
        <span
          className="text-[9px] font-semibold uppercase tracking-[0.12em]"
          style={{ color: "rgba(184,126,255,0.7)" }}
        >
          {t("consensusLabel")}
        </span>
        <span
          className="font-mono text-lg font-bold tabular-nums leading-none"
          style={{ color: "var(--brand-lavender)" }}
        >
          {consensus.toFixed(1)}
        </span>
      </div>

      {/* Reward */}
      <div
        className="flex flex-col items-center gap-1 rounded-[var(--radius-sm)] px-2 py-2.5 transition-all duration-300"
        style={rewardStyle}
      >
        <span className="text-[9px] font-semibold uppercase tracking-[0.12em] opacity-60">
          {t("rewardLabel")}
        </span>
        <span className="flex items-baseline gap-1 font-mono text-lg font-bold tabular-nums leading-none">
          +{reward}
          <span className="text-[9px] font-normal opacity-50">FREN</span>
        </span>
      </div>
    </div>
  )

  const photoOverlays = (
    <>
      {/* Gradient scrim for badge readability */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 rounded-b-[var(--radius-lg)]"
        style={{
          background:
            "linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 100%)",
        }}
      />

      {/* Your score badge — bottom-left */}
      <div className="absolute bottom-3 left-3 z-10">
        <div
          className="rounded-[10px] px-2.5 py-1.5 backdrop-blur-md"
          style={{
            background: "rgba(11,11,15,0.72)",
            boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.1)",
          }}
        >
          <div className="text-[8px] font-semibold uppercase tracking-widest text-white/40">
            You
          </div>
          <div className="font-mono text-2xl font-bold tabular-nums leading-none text-white">
            {value.toFixed(1)}
          </div>
        </div>
      </div>

      {/* Consensus badge — bottom-right */}
      <div className="absolute bottom-3 right-3 z-10">
        <div
          className="rounded-[10px] px-2.5 py-1.5 backdrop-blur-md"
          style={{
            background: "rgba(11,11,15,0.72)",
            boxShadow: "inset 0 0 0 1px rgba(184,126,255,0.28)",
          }}
        >
          <div
            className="text-[8px] font-semibold uppercase tracking-widest"
            style={{ color: "rgba(184,126,255,0.6)" }}
          >
            Consensus
          </div>
          <div
            className="font-mono text-2xl font-bold tabular-nums leading-none"
            style={{ color: "var(--brand-lavender)" }}
          >
            {consensus.toFixed(1)}
          </div>
        </div>
      </div>

      {/* Near-consensus pill */}
      <AnimatePresence>
        {nearConsensus && !reduce && (
          <motion.div
            className="absolute left-1/2 top-3 z-10 -translate-x-1/2"
            initial={{ opacity: 0, y: -6, scale: 0.88 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.88 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="flex items-center gap-1.5 rounded-full px-3 py-1 backdrop-blur-sm"
              style={{
                background: "rgba(0,226,226,0.12)",
                boxShadow: "inset 0 0 0 1px rgba(0,226,226,0.35)",
              }}
            >
              <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--brand-cyan)]" />
              <span className="text-xs font-semibold text-[var(--brand-cyan)]">
                Near consensus
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )

  const photoCard = reduce ? (
    <div
      className="relative mx-auto aspect-[4/5] w-full max-w-[min(100%,340px)] overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--bg-elev)]"
      style={{ boxShadow: SHADOW_IDLE }}
    >
      <Image
        src={DEMO_PHOTO}
        alt=""
        fill
        className="object-cover"
        sizes="(max-width: 1024px) 92vw, 340px"
        priority={false}
        unoptimized
      />
      {photoOverlays}
    </div>
  ) : (
    <motion.div
      className="relative mx-auto aspect-[4/5] w-full max-w-[min(100%,340px)] overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--bg-elev)]"
      animate={
        nearConsensus
          ? { boxShadow: [SHADOW_IDLE, SHADOW_NEAR, SHADOW_IDLE] }
          : { boxShadow: SHADOW_IDLE }
      }
      transition={
        nearConsensus
          ? { boxShadow: { duration: 1.85, repeat: Infinity, ease: "easeInOut" } }
          : { boxShadow: { duration: 0.3 } }
      }
    >
      <Image
        src={DEMO_PHOTO}
        alt=""
        fill
        className="object-cover"
        sizes="(max-width: 1024px) 92vw, 340px"
        priority={false}
        unoptimized
      />
      {photoOverlays}
    </motion.div>
  )

  const header = (
    <div className="flex items-center justify-between">
      <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--fg-muted)]">
        {t("title")}
      </span>
      <div
        className="flex items-center gap-1.5 rounded-full px-2.5 py-0.5"
        style={{
          background: "rgba(0,226,226,0.08)",
          boxShadow: "inset 0 0 0 1px rgba(0,226,226,0.18)",
        }}
      >
        <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--brand-cyan)]" />
        <span
          className="text-[9px] font-bold uppercase tracking-widest"
          style={{ color: "var(--brand-cyan)" }}
        >
          Live
        </span>
      </div>
    </div>
  )

  const inner = (
    <div className="space-y-4">
      {header}
      {photoCard}
      {statsRow}
      <RatingSlider
        id={sliderId}
        value={value}
        onChange={setValue}
        ariaLabel={t("sliderAria")}
      />
    </div>
  )

  if (reduce) {
    return (
      <div className="w-full rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)]/55 p-5 md:p-6">
        {inner}
      </div>
    )
  }

  return (
    <motion.div
      className="backdrop-blur-md w-full rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--bg)]/55 p-5 md:p-6"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-15%" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {inner}
    </motion.div>
  )
}
