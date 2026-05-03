"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

const PHOTOS = [
  "/placeholders/p1.svg",
  "/placeholders/p2.svg",
  "/placeholders/p3.svg",
  "/placeholders/p4.svg",
  "/placeholders/p5.svg",
  "/placeholders/p6.svg",
  "/placeholders/p7.svg",
  "/placeholders/p8.svg",
];

const colsClass =
  "grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 md:gap-3";

function PhotoImg({ src }: { src: string }) {
  return (
    <Image
      src={src}
      alt=""
      fill
      className="object-cover"
      sizes="(max-width: 768px) 45vw, 200px"
      unoptimized
    />
  );
}

export function PhotoWall() {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <div className={colsClass} aria-hidden>
        {PHOTOS.map((src) => (
          <div
            key={src}
            className="relative aspect-[4/5] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--card)]"
          >
            <PhotoImg src={src} />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={colsClass} aria-hidden>
      {PHOTOS.map((src, i) => (
        <motion.div
          key={src}
          className="relative aspect-[4/5] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--card)] shadow-[0_0_0_1px_rgba(0,226,226,0.06)]"
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45, delay: i * 0.06 }}
          whileHover={{ scale: 1.02, y: -4 }}
        >
          <PhotoImg src={src} />
        </motion.div>
      ))}
    </div>
  );
}
