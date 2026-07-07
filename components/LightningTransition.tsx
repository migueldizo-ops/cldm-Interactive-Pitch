"use client";

import { ReactNode, useRef } from "react";
import { motion, useInView } from "framer-motion";
import LightningBolt from "./LightningBolt";

type Props = {
  children: ReactNode;
  direction?: "left" | "right" | "top" | "bottom";
};

export default function LightningTransition({
  children,
  direction = "left",
}: Props) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.50   });

  return (
    <section ref={ref} className="relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isInView ? [0, 0.16, 0] : 0 }}
        transition={{ duration: 0.22, delay: 0.32 }}
        className="pointer-events-none absolute inset-0 z-40 bg-[#F5C400]"
      />

      {isInView && (
        <div className="pointer-events-none absolute inset-0 z-50 flex items-center justify-center">
          <LightningBolt direction={direction} />
        </div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 80, scale: 0.96, filter: "blur(18px)" }}
        animate={
          isInView
            ? { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
            : {}
        }
        transition={{ duration: 0.9, delay: 0.58, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </section>
  );
}