"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { makeBolt } from "./boltPath";

/**
 * The final CTA button, glowing and convulsing with electricity.
 * Small arcs flicker around the border on an interval once in view.
 */
export default function ElectricButton() {
  const reduce = useReducedMotion();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setTick((t) => t + 1), 900);
    return () => clearInterval(id);
  }, [reduce]);

  // Regenerate a couple of border arcs each tick for a crackling feel.
  const arcs = useMemo(() => {
    const w = 300;
    const h = 64;
    return [
      makeBolt(10, 4, w - 30, 6, 10, 0).main,
      makeBolt(w - 6, 12, w - 8, h - 12, 8, 0).main,
      makeBolt(w - 40, h - 4, 24, h - 6, 10, 0).main,
      makeBolt(6, h - 14, 8, 14, 8, 0).main,
    ];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tick]);

  return (
    <motion.a
      href="https://www.chain-lightning.com/"
      target="_blank"
      rel="noreferrer"
      whileHover={{ scale: 1.04, y: -2 }}
      whileTap={{ scale: 0.97 }}
      animate={{
        boxShadow: reduce
          ? "0 0 20px rgba(245,196,0,0.4)"
          : [
              "0 0 18px rgba(245,196,0,0.35)",
              "0 0 46px rgba(245,196,0,0.75)",
              "0 0 22px rgba(245,196,0,0.4)",
            ],
      }}
      transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      className="relative mt-10 inline-flex rounded-full bg-[#F5C400] px-8 py-4 text-sm font-bold uppercase tracking-[0.25em] text-black"
    >
      {/* crackling border arcs */}
      {!reduce && (
        <svg
          className="pointer-events-none absolute -inset-2 h-[calc(100%+16px)] w-[calc(100%+16px)]"
          viewBox="0 0 300 64"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden
        >
          {arcs.map((d, i) => (
            <motion.path
              key={`${tick}-${i}`}
              d={d}
              stroke="#FFFDF0"
              strokeWidth="1.5"
              strokeLinecap="round"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.9, 0] }}
              transition={{ duration: 0.35, delay: i * 0.06, ease: "easeOut" }}
              style={{ filter: "drop-shadow(0 0 3px #F5C400)" }}
            />
          ))}
        </svg>
      )}
      Book Your Design Show
    </motion.a>
  );
}
