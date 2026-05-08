"use client";

import { useReducer, useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Container } from "@/components/layout/Container";

/* ─── Types ──────────────────────────────────────────────────────────────────── */
interface Photo {
  id: number;
  src: string;
  category: string;
  label: string;
  /** 1–5 scale, matching the star widget */
  consensus: number;
  consensusCaption: string;
}

interface State {
  step: number;
  /** null = not yet rated; 1–5 = star rating */
  ratings: (number | null)[];
  showConsensus: boolean;
  showModal: boolean;
  onWaitlist: boolean;
}

type Action =
  | { type: "RATE"; value: number }
  | { type: "ADVANCE" }
  | { type: "CLOSE_MODAL" }
  | { type: "SET_ON_WAITLIST" };

/* ─── Data ───────────────────────────────────────────────────────────────────── */
const PHOTOS: Photo[] = [
  {
    id: 1,
    src: "https://images.pexels.com/photos/1539759/pexels-photo-1539759.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    category: "Portrait",
    label: "Golden hour glow",
    consensus: 4.1,
    consensusCaption: "Community loves it",
  },
  {
    id: 2,
    src: "https://images.stockcake.com/public/9/7/a/97a81456-5b73-45a4-b33c-6442d47b25b1/neon-rain-reflections-stockcake.jpg",
    category: "Street",
    label: "Midnight neon",
    consensus: 3.2,
    consensusCaption: "Mixed opinions",
  },
  {
    id: 3,
    src: "https://images.pexels.com/photos/4132324/pexels-photo-4132324.jpeg",
    category: "Building",
    label: "Glowing building",
    consensus: 4.6,
    consensusCaption: "Near-perfect score",
  },
];

const TOTAL = PHOTOS.length;
const STAR_LABELS = ["Poor", "Fair", "Good", "Great", "Excellent"] as const;

/* ─── Reducer ────────────────────────────────────────────────────────────────── */
function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "RATE": {
      if (state.ratings[state.step] !== null) return state;
      const next = [...state.ratings];
      next[state.step] = action.value;
      return { ...state, ratings: next, showConsensus: true };
    }
    case "ADVANCE": {
      const next = state.step + 1;
      if (next >= TOTAL) {
        return { ...state, step: next, showConsensus: false, showModal: true };
      }
      return { ...state, step: next, showConsensus: false };
    }
    case "CLOSE_MODAL":
      return { ...state, showModal: false };
    case "SET_ON_WAITLIST":
      return { ...state, onWaitlist: true };
    default:
      return state;
  }
}

const INITIAL: State = {
  step: 0,
  ratings: [null, null, null],
  showConsensus: false,
  showModal: false,
  onWaitlist: false,
};

/* ─── Helpers ────────────────────────────────────────────────────────────────── */
function calcTasteScore(ratings: (number | null)[]): number {
  const vals = ratings.filter((r): r is number => r !== null);
  if (!vals.length) return 0;
  return Math.round((vals.reduce((a, b) => a + b, 0) / vals.length) * 10) / 10;
}

/* ─── Star icon ──────────────────────────────────────────────────────────────── */
function StarIcon({ filled, half }: { filled: boolean; half?: boolean }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="h-full w-full">
      <defs>
        {half && (
          <linearGradient id="half-fill" x1="0" x2="1" y1="0" y2="0">
            <stop offset="50%" stopColor="#FFD74A" />
            <stop offset="50%" stopColor="transparent" />
          </linearGradient>
        )}
      </defs>
      <path
        d="M10 1.8 l2.35 4.77 5.26.76-3.8 3.7.9 5.23L10 13.76l-4.71 2.48.9-5.23-3.8-3.7 5.26-.76L10 1.8z"
        fill={half ? "url(#half-fill)" : filled ? "#FFD74A" : "none"}
        stroke={filled || half ? "#FFD74A" : "rgba(255,255,255,0.22)"}
        strokeWidth={1.4}
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ─── Star row widget ────────────────────────────────────────────────────────── */
function StarRow({
  value,
  locked,
  onRate,
  reduce,
}: {
  value: number | null;
  locked: boolean;
  onRate: (v: number) => void;
  reduce: boolean;
}) {
  const [hover, setHover] = useState(0);
  const [sparkle, setSparkle] = useState<number | null>(null);

  const handleClick = useCallback(
    (star: number) => {
      if (locked) return;
      setSparkle(star);
      setTimeout(() => setSparkle(null), 450);
      onRate(star);
    },
    [locked, onRate],
  );

  const display = locked ? (value ?? 0) : hover || value || 0;
  const label = display > 0 ? STAR_LABELS[display - 1] : "Rate this photo";

  return (
    <div className="flex flex-col items-center gap-3 p-5">
      {/* Label */}
      <p className="min-h-[1.25rem] text-sm font-semibold text-[#F5F5F7]">
        {label}
      </p>

      {/* Stars */}
      <div
        className="flex gap-1.5"
        onMouseLeave={() => !locked && setHover(0)}
        role="group"
        aria-label="Star rating"
      >
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = star <= display;
          const isSparkle = sparkle === star;

          return (
            <button
              key={star}
              onClick={() => handleClick(star)}
              onMouseEnter={() => !locked && setHover(star)}
              disabled={locked}
              aria-label={`${star} star${star > 1 ? "s" : ""}, ${STAR_LABELS[star - 1]}`}
              className="relative h-9 w-9 rounded-lg p-1 transition-colors duration-100 disabled:cursor-default"
              style={{
                background: filled
                  ? "rgba(255,215,74,0.12)"
                  : "rgba(255,255,255,0.04)",
              }}
            >
              <motion.span
                className="block h-full w-full"
                animate={
                  reduce
                    ? {}
                    : isSparkle
                      ? { scale: [1, 1.35, 1], rotate: [0, 12, -8, 0] }
                      : filled && !locked
                        ? { scale: [1, 1.08, 1] }
                        : { scale: 1 }
                }
                transition={{ duration: 0.35, ease: "easeOut" }}
              >
                <StarIcon filled={filled} />
              </motion.span>

              {/* Sparkle burst */}
              <AnimatePresence>
                {isSparkle && !reduce && (
                  <motion.span
                    className="pointer-events-none absolute -right-1 -top-1 text-xs"
                    initial={{ opacity: 0, scale: 0, rotate: 0 }}
                    animate={{ opacity: 1, scale: 1, rotate: 180 }}
                    exit={{ opacity: 0, scale: 0, rotate: 360 }}
                    transition={{ duration: 0.4 }}
                    aria-hidden
                  >
                    ✨
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ─── Component ──────────────────────────────────────────────────────────────── */
export function MiniDemo() {
  const reduce = useReducedMotion();
  const [state, dispatch] = useReducer(reducer, INITIAL);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const photo = PHOTOS[Math.min(state.step, TOTAL - 1)];
  const tasteScore = calcTasteScore(state.ratings);
  const done = state.step >= TOTAL && !state.showModal;

  useEffect(() => {
    try {
      if (localStorage.getItem("fs_waitlist_joined")) {
        dispatch({ type: "SET_ON_WAITLIST" });
      }
    } catch {
      // localStorage unavailable
    }
  }, []);

  useEffect(() => {
    if (state.showConsensus) {
      timerRef.current = setTimeout(() => dispatch({ type: "ADVANCE" }), 2000);
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [state.showConsensus, state.step]);

  return (
    <section className="border-y border-[var(--border)] bg-[var(--card)]/10 px-4 py-20 md:px-6">
      <Container className="flex flex-col items-center gap-8">
        {/* Heading */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-[var(--foreground)] md:text-4xl">
            Try it before you join.
          </h2>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Rate 3 photos — see the consensus, earn your taste score.
          </p>
        </div>

        {/* Progress dots */}
        <div className="flex items-center gap-2">
          {PHOTOS.map((_, i) => {
            const rated = state.ratings[i] !== null;
            const active = i === state.step && state.step < TOTAL;
            return (
              <motion.div
                key={i}
                className="h-2 rounded-full"
                animate={{
                  width: active ? 28 : 8,
                  backgroundColor: rated
                    ? "#B87EFF"
                    : active
                      ? "#00E2E2"
                      : "rgba(255,255,255,0.15)",
                }}
                transition={{ duration: reduce ? 0 : 0.3 }}
              />
            );
          })}
        </div>

        {/* Card area — photo stepper or end state */}
        <div className="w-full max-w-sm">
          <AnimatePresence mode="wait">
            {/* ── End state ─────────────────────────────────────────────── */}
            {done && (
              <motion.div
                key="done"
                className="overflow-hidden rounded-3xl border border-[rgba(184,126,255,0.22)] bg-[#14141B] shadow-xl shadow-black/40"
                initial={{ opacity: 0, scale: 0.94, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduce ? 0 : 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                {/* Ambient glow */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-32 opacity-40"
                  style={{
                    background:
                      "radial-gradient(ellipse at 50% -10%, rgba(184,126,255,0.5) 0%, transparent 70%)",
                  }}
                />

                <div className="relative p-7 text-center">
                  {/* Taste score */}
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#A0A0AE]">
                    Your taste score
                  </p>
                  <p
                    className="mt-1 text-6xl font-bold"
                    style={{
                      background: "linear-gradient(130deg, #B87EFF 30%, #00E2E2 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {tasteScore}
                    <span className="text-2xl font-semibold text-[#A0A0AE]">/5</span>
                  </p>

                  {/* Per-photo recap */}
                  <div className="mt-6 flex flex-col gap-2">
                    {PHOTOS.map((p, i) => {
                      const r = state.ratings[i];
                      return (
                        <div
                          key={p.id}
                          className="flex items-center justify-between rounded-xl border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.03)] px-4 py-2.5"
                        >
                          <div className="flex items-center gap-3">
                            <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-lg ring-1 ring-white/10">
                              <Image
                                src={p.src}
                                alt=""
                                fill
                                sizes="32px"
                                className="object-cover"
                              />
                            </div>
                            <div className="text-left">
                              <p className="text-xs font-semibold text-[#F5F5F7]">{p.label}</p>
                              <p className="text-[10px] text-[#A0A0AE]">{p.category}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-0.5">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <span key={s} className="h-3.5 w-3.5">
                                <StarIcon filled={s <= (r ?? 0)} />
                              </span>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* CTA */}
                  <div className="mt-6">
                    {state.onWaitlist ? (
                      <div className="flex items-center justify-center gap-2 rounded-xl border border-[rgba(0,226,226,0.22)] bg-[rgba(0,226,226,0.08)] px-4 py-3 text-sm font-semibold text-[#00E2E2]">
                        Already on the list ✓
                      </div>
                    ) : (
                      <a
                        href="#waitlist"
                        className="block rounded-xl bg-gradient-to-r from-[#B87EFF] to-[#00E2E2] py-3 text-sm font-bold text-[#0B0B0F] transition hover:opacity-90"
                      >
                        Claim your 50 FREN →
                      </a>
                    )}
                    <p className="mt-3 text-xs text-[#A0A0AE]">
                      FREN tokens vest on launch day. No wallet needed.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ── Photo stepper ─────────────────────────────────────────── */}
            {!done && (
              <motion.div
                key={photo.id}
                className="overflow-hidden rounded-3xl border border-[rgba(255,255,255,0.07)] bg-[#14141B] shadow-xl shadow-black/40"
                initial={{ opacity: 0, scale: 0.94, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -14 }}
                transition={{ duration: reduce ? 0 : 0.38, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                {/* Photo */}
                <div className="relative h-60 w-full">
                  <Image
                    src={photo.src}
                    alt={photo.label}
                    fill
                    sizes="(max-width: 768px) 100vw, 384px"
                    className="object-cover"
                    priority={state.step === 0}
                  />
                  {/* Grain overlay */}
                  <div
                    aria-hidden
                    className="absolute inset-0 opacity-[0.18] mix-blend-overlay"
                    style={{
                      backgroundImage:
                        "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
                      backgroundSize: "256px 256px",
                    }}
                  />

                  {/* Category badge */}
                  <div className="absolute left-3 top-3 rounded-full bg-black/50 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                    {photo.category}
                  </div>

                  {/* Step counter */}
                  <div className="absolute right-3 top-3 rounded-full bg-black/50 px-3 py-1 font-mono text-xs font-semibold text-white/70 backdrop-blur-sm">
                    {state.step + 1}/{TOTAL}
                  </div>

                  {/* Caption */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/75 to-transparent p-4">
                    <p className="text-base font-semibold text-white">{photo.label}</p>
                  </div>

                  {/* Consensus reveal */}
                  <AnimatePresence>
                    {state.showConsensus && (
                      <motion.div
                        className="absolute inset-0 flex flex-col items-center justify-center bg-black/65 backdrop-blur-md"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: reduce ? 0 : 0.22 }}
                      >
                        <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#00E2E2]">
                          Consensus
                        </p>

                        {/* Consensus stars */}
                        <div className="flex gap-1.5">
                          {[1, 2, 3, 4, 5].map((s, si) => {
                            const filled = s <= Math.round(photo.consensus);
                            return (
                              <motion.span
                                key={s}
                                className="h-8 w-8"
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{
                                  duration: reduce ? 0 : 0.3,
                                  delay: reduce ? 0 : si * 0.07,
                                  ease: "backOut",
                                }}
                              >
                                <StarIcon filled={filled} />
                              </motion.span>
                            );
                          })}
                        </div>

                        <p className="mt-1.5 text-xl font-bold text-white">{photo.consensus}</p>
                        <p className="text-xs text-white/60">{photo.consensusCaption}</p>

                        {/* Bar */}
                        <div className="mt-4 h-1.5 w-36 overflow-hidden rounded-full bg-white/15">
                          <motion.div
                            className="h-full rounded-full bg-gradient-to-r from-[#B87EFF] to-[#00E2E2]"
                            initial={{ width: 0 }}
                            animate={{ width: `${(photo.consensus / 5) * 100}%` }}
                            transition={{ duration: reduce ? 0 : 0.6, ease: "easeOut" }}
                          />
                        </div>

                        <p className="mt-3 text-xs text-white/45">
                          Your pick:{" "}
                          <span className="font-semibold text-white/75">
                            {state.ratings[state.step] !== null
                              ? STAR_LABELS[(state.ratings[state.step] as number) - 1]
                              : "—"}
                          </span>
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Star rating widget */}
                <StarRow
                  value={state.ratings[state.step]}
                  locked={state.ratings[state.step] !== null}
                  onRate={(v) => dispatch({ type: "RATE", value: v })}
                  reduce={!!reduce}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Container>

      {/* Unlock modal */}
      <AnimatePresence>
        {state.showModal && (
          <UnlockModal
            tasteScore={tasteScore}
            onWaitlist={state.onWaitlist}
            onClose={() => dispatch({ type: "CLOSE_MODAL" })}
            reduce={!!reduce}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

/* ─── Unlock modal ───────────────────────────────────────────────────────────── */
function UnlockModal({
  tasteScore,
  onWaitlist,
  onClose,
  reduce,
}: {
  tasteScore: number;
  onWaitlist: boolean;
  onClose: () => void;
  reduce: boolean;
}) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? 0 : 0.2 }}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden
      />

      {/* Sheet */}
      <motion.div
        className="relative w-full max-w-sm overflow-hidden rounded-3xl border border-[rgba(184,126,255,0.28)] bg-[#14141B]"
        initial={{ scale: 0.88, y: 40, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, y: 30, opacity: 0 }}
        transition={{ duration: reduce ? 0 : 0.38, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        {/* Glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-40 opacity-50"
          style={{
            background:
              "radial-gradient(ellipse at 50% -20%, rgba(184,126,255,0.45) 0%, transparent 70%)",
          }}
        />

        <div className="relative p-7 text-center">
          {/* Icon */}
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[rgba(184,126,255,0.14)] text-4xl">
            🏆
          </div>

          {/* FREN pill */}
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[rgba(255,178,63,0.14)] px-4 py-1.5 text-sm font-bold text-[#FFB23F]">
            <span aria-hidden>✦</span>
            You earned 50 FREN
          </div>

          <h3 className="mt-3 text-xl font-bold text-[#F5F5F7]">Reserved for launch day.</h3>

          {/* Taste score */}
          <div className="my-5 flex items-center justify-center rounded-2xl border border-[rgba(255,255,255,0.07)] bg-[rgba(255,255,255,0.04)] py-5">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#A0A0AE]">
                Your taste score
              </p>
              <p
                className="mt-1 text-4xl font-bold"
                style={{
                  background: "linear-gradient(130deg, #B87EFF 30%, #00E2E2 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {tasteScore}
                <span className="text-xl font-semibold text-[#A0A0AE]">/5</span>
              </p>
            </div>
          </div>

          {/* CTA */}
          {onWaitlist ? (
            <button
              onClick={onClose}
              className="w-full rounded-xl border border-[rgba(0,226,226,0.25)] bg-[rgba(0,226,226,0.1)] py-3 text-sm font-semibold text-[#00E2E2] transition hover:bg-[rgba(0,226,226,0.18)]"
            >
              Already on the list ✓
            </button>
          ) : (
            <a
              href="#waitlist"
              onClick={onClose}
              className="block w-full rounded-xl bg-gradient-to-r from-[#B87EFF] to-[#00E2E2] py-3 text-sm font-bold text-[#0B0B0F] transition hover:opacity-90"
            >
              Claim now →
            </a>
          )}

          <p className="mt-4 text-xs text-[#A0A0AE]">
            FREN tokens vest on launch day. No wallet needed.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
