"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type Props = {
  children: ReactNode;
  className?: string;
};

/** Renders animated `motion.div` or static `div` when reduced motion is preferred. */
export function MotionWrapper({ children, className = "" }: Props) {
  const reduce = useReducedMotion();
  if (reduce) {
    return <div className={className}>{children}</div>;
  }
  return <motion.div className={className}>{children}</motion.div>;
}
