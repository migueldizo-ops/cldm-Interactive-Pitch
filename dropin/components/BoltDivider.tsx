"use client";

import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { makeBolt } from "./boltPath";

/**
 * A thin lightning bolt that screeches horizontally across the screen
 * when scrolled into view, drawing a subtle divider line behind it.
 */
export default function BoltDivider({
  direction = "left",
}: {
  direction?: "left" | "right";
}) {
  const reduce = useReducedMotion();
  // Bolt across a 1200 x 60 strip, mostly horizontal with small jitter.
  const bolt = useMemo(
    () =>
      direction === "left"
        ? makeBolt(-20, 30, 1220, 30, 26, 2)
        : makeBolt(1220, 30, -20, 30, 26, 2),
    [direction]
  );

  return (
    <div className="relative mx-auto h-16 w-full max-w-[1400px] overflow-hidden">
      {/* Faint static baseline */}
      <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/8" />

      {reduce ? (
        <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[#F5C400]/40" />
      ) : (
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1200 60"
          preserveAspectRatio="none"
          fill="none"
        >
          <defs>
            <filter id="divGlow" x="-5%" y="-200%" width="110%" height="500%">
              <feGaussianBlur stdDeviation="2.5" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <motion.path
            d={bolt.main}
            stroke="#F5C400"
            strokeWidth="2.5"
            strokeLinecap="round"
            filter="url(#divGlow)"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: [0, 1, 1, 0.5] }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
          <motion.path
            d={bolt.main}
            stroke="#FFFDF0"
            strokeWidth="1"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: [0, 1, 0] }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
          {/* leftover static hairline after the strike */}
          <motion.line
            x1="0"
            y1="30"
            x2="1200"
            y2="30"
            stroke="#F5C400"
            strokeWidth="0.6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.28 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.3, delay: 0.4 }}
          />
        </svg>
      )}
    </div>
  );
}
