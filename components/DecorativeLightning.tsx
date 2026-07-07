"use client";

import { motion } from "framer-motion";

export default function DecorativeLightning({
  side = "left",
}: {
  side?: "left" | "right";
}) {
  return (
    <motion.svg
      width="180"
      height="420"
      viewBox="0 0 180 420"
      className={`absolute pointer-events-none z-0 ${
        side === "left"
          ? "left-0 -translate-x-1/3"
          : "right-0 translate-x-1/3"
      } top-1/2 -translate-y-1/2`}
      initial={{
        opacity: 0,
        scale: 0.9,
      }}
      whileInView={{
        opacity: [0, 0.12, 0.28, 0.1],
        scale: [0.9, 1.03, 1],
      }}
      viewport={{ once: false }}
      transition={{
        duration: 1,
      }}
    >
      <defs>
        <filter id="boltGlow">
          <feGaussianBlur stdDeviation="5" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      <motion.path
        d="
        M105 0
        L70 95
        L115 95
        L55 210
        L110 210
        L45 330
        L85 330
        L55 420
        "
        fill="none"
        stroke="#F5C400"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#boltGlow)"
        initial={{
          pathLength: 0,
        }}
        whileInView={{
          pathLength: 1,
        }}
        viewport={{ once: false }}
        transition={{
          duration: 0.45,
          ease: "easeOut",
        }}
      />
    </motion.svg>
  );
}