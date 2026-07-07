"use client";

import { motion } from "framer-motion";

type LightningBoltProps = {
  direction?: "left" | "right" | "top" | "bottom";
};

export default function LightningBolt({
  direction = "left",
}: LightningBoltProps) {
  const start = {
    left: { x: -700, y: -120, rotate: 18 },
    right: { x: 700, y: -120, rotate: -18 },
    top: { x: 0, y: -600, rotate: 0 },
    bottom: { x: 0, y: 600, rotate: 180 },
  };

  return (
    <motion.div
      initial={{
        opacity: 0,
        ...start[direction],
        scale: 0.8,
      }}
      animate={{
        opacity: [0, 1, 1, 0],
        x: 0,
        y: 0,
        scale: [0.8, 1.08, 1],
      }}
      transition={{
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="pointer-events-none absolute z-[100]"
    >
      <svg
        width="220"
        height="420"
        viewBox="0 0 220 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="boltGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="8" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Main Bolt */}
        <path
          d="
          M122 0
          L70 120
          H122
          L55 255
          H108
          L42 420
          L165 210
          H112
          L170 90
          H118
          Z"
          fill="#F5C400"
          filter="url(#boltGlow)"
        />

        {/* Core Highlight */}
        <path
          d="
          M118 18
          L83 112
          H123
          L72 240
          H112
          L63 360
          L145 210
          H103
          L150 102
          H115
          Z"
          fill="#FFF7A3"
          opacity="0.9"
        />
      </svg>
    </motion.div>
  );
}