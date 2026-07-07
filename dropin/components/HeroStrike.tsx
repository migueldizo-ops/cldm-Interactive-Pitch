"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { makeBolt } from "./boltPath";

/**
 * One-shot hero strike: a jagged bolt draws from top to bottom,
 * hits the floor, and fires a screen-wide flash. Fires once per load.
 * onDone() is called after the strike so the parent can reveal content.
 */
export default function HeroStrike({ onDone }: { onDone?: () => void }) {
  const reduce = useReducedMotion();
  const [flash, setFlash] = useState(false);

  // Build a bolt down the viewBox (1000 x 1000, we scale to viewport).
  const bolt = useMemo(() => makeBolt(520, -20, 470, 1020, 150, 3), []);

  useEffect(() => {
    if (reduce) {
      onDone?.();
      return;
    }
    // Strike draw ~0.5s, then flash, then reveal.
    const t1 = setTimeout(() => setFlash(true), 480);
    const t2 = setTimeout(() => setFlash(false), 760);
    const t3 = setTimeout(() => onDone?.(), 620);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [reduce, onDone]);

  if (reduce) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-[60] overflow-hidden">
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <filter id="heroGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Outer glow bolt */}
        <motion.path
          d={bolt.main}
          stroke="#F5C400"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#heroGlow)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: [0, 1, 1, 0.2] }}
          transition={{ duration: 0.5, ease: "easeIn" }}
        />
        {/* White-hot core */}
        <motion.path
          d={bolt.main}
          stroke="#FFFDF0"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: [0, 1, 1, 0] }}
          transition={{ duration: 0.5, ease: "easeIn" }}
        />
        {/* Forks */}
        {bolt.forks.map((f, i) => (
          <motion.path
            key={i}
            d={f}
            stroke="#F5C400"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#heroGlow)"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: [0, 0.9, 0] }}
            transition={{ duration: 0.42, delay: 0.2 + i * 0.05, ease: "easeOut" }}
          />
        ))}

        {/* Impact burst at the floor */}
        <motion.circle
          cx="470"
          cy="990"
          r="8"
          fill="#FFFDF0"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: [0, 1, 0], scale: [0, 14, 22] }}
          transition={{ duration: 0.5, delay: 0.42, ease: "easeOut" }}
          style={{ transformOrigin: "470px 990px" }}
        />
      </svg>

      {/* Full-screen electric flash */}
      <motion.div
        className="absolute inset-0 bg-[#FFFBE6]"
        initial={{ opacity: 0 }}
        animate={{ opacity: flash ? [0, 0.9, 0] : 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      />
    </div>
  );
}
