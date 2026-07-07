"use client";

import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { makeBolt } from "./boltPath";

/**
 * Two bolts fire in from the left and right edges and converge on the
 * center (the button). Fires when the CTA scrolls into view.
 * Place absolutely; center of the viewBox (500,320) sits over the button.
 */
export default function CtaStrike() {
  const reduce = useReducedMotion();

  const left = useMemo(() => makeBolt(-20, 120, 480, 320, 70, 2), []);
  const right = useMemo(() => makeBolt(1020, 120, 520, 320, 70, 2), []);

  if (reduce) return null;

  return (
    <motion.div
      className="pointer-events-none absolute inset-0 z-[5]"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.5 }}
    >
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1000 640"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
      >
        <defs>
          <filter id="ctaGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {[left, right].map((bolt, side) => (
          <g key={side}>
            <motion.path
              d={bolt.main}
              stroke="#F5C400"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#ctaGlow)"
              variants={{
                hidden: { pathLength: 0, opacity: 0 },
                show: { pathLength: 1, opacity: [0, 1, 1, 0.15] },
              }}
              transition={{ duration: 0.42, delay: side * 0.06, ease: "easeIn" }}
            />
            <motion.path
              d={bolt.main}
              stroke="#FFFDF0"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              variants={{
                hidden: { pathLength: 0, opacity: 0 },
                show: { pathLength: 1, opacity: [0, 1, 0] },
              }}
              transition={{ duration: 0.42, delay: side * 0.06, ease: "easeIn" }}
            />
            {bolt.forks.map((f, i) => (
              <motion.path
                key={i}
                d={f}
                stroke="#F5C400"
                strokeWidth="3"
                strokeLinecap="round"
                filter="url(#ctaGlow)"
                variants={{
                  hidden: { pathLength: 0, opacity: 0 },
                  show: { pathLength: 1, opacity: [0, 0.8, 0] },
                }}
                transition={{ duration: 0.35, delay: 0.15 + i * 0.05, ease: "easeOut" }}
              />
            ))}
          </g>
        ))}

        {/* Convergence burst on the button */}
        <motion.circle
          cx="500"
          cy="320"
          r="8"
          fill="#FFFDF0"
          variants={{
            hidden: { opacity: 0, scale: 0 },
            show: { opacity: [0, 1, 0], scale: [0, 10, 18] },
          }}
          transition={{ duration: 0.5, delay: 0.38, ease: "easeOut" }}
          style={{ transformOrigin: "500px 320px" }}
        />
      </svg>
    </motion.div>
  );
}
