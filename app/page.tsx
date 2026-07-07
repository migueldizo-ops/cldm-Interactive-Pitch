"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Afacad_Flux } from "next/font/google";
import { Component as LightningSplit } from "@/components/ui/lightning-split";

const afacadFlux = Afacad_Flux({ subsets: ["latin"], weight: ["400", "700", "900"] });

const deliverables = [
  {
    title: "Website",
    icon: "◎",
    points: [
      "A page built to turn visitors into trial students.",
      "Class schedule, offer, proof, and booking path.",
      "Mobile-first layout for people browsing fast.",
    ],
  },
  {
    title: "Brand",
    icon: "◇",
    points: [
      "A sharper identity that makes your dojo feel credible.",
      "Visual direction for posts, ads, and announcements.",
      "Messaging that feels serious without sounding corporate.",
    ],
  },
  {
    title: "Content",
    icon: "▶",
    points: [
      "Simple campaign ideas for trial classes and signups.",
      "Social copy your team can actually use.",
      "Hooks that speak to beginners, parents, and competitors.",
    ],
  },
  {
    title: "Strategy",
    icon: "↗",
    points: [
      "A clear launch path for your next offer.",
      "What to say, where to send people, and what to ask them to do.",
      "Less guessing. More momentum.",
    ],
  },
];

const steps = [
  [
    "01",
    "Book",
    "Choose a time, share your goals, and bring whatever you already have. We come ready to build around your dojo.",
  ],
  [
    "02",
    "Live Session",
    "Join a live Design Show — a real-time creative session where your brand identity, website, and marketing materials take shape while you watch. Revisions happen on the spot.",
  ],
  [
    "03",
    "Launch",
    "Walk away with a complete brand kit, a live website, social assets, and everything you need to start marketing — all shipped the same day. No waiting weeks. Done.",
  ],
];

/* ------------------------------------------------------------------ */
/*  Section divider — a subtle jolt screeches across to draw the seam  */
/* ------------------------------------------------------------------ */

function LightningDivider({ direction = "left" }: { direction?: "left" | "right" }) {
  const fromLeft = direction === "left";

  // A jagged horizontal bolt drawn across the seam, layered like the hero bolt
  // (soft halo + yellow mid + hot white core) and drawn on with pathLength.
  const path = fromLeft
    ? "M0 20 L120 12 L180 30 L300 8 L360 32 L520 14 L580 28 L760 10 L820 30 L1000 20"
    : "M1000 20 L880 12 L820 30 L700 8 L640 32 L480 14 L420 28 L240 10 L180 30 L0 20";
  // small forks flicking off the main channel at the sharp vertices
  const forks = fromLeft
    ? "M180 30 L160 40 M360 32 L344 42 M580 28 L596 40 M300 8 L288 -2 L820 30 L806 40"
    : "M820 30 L840 40 M640 32 L656 42 M420 28 L404 40 M700 8 L712 -2 L180 30 L194 40";

  return (
    <div className="relative mx-auto h-20 max-w-7xl overflow-hidden md:h-24">
      {/* faint ambient flash as the jolt passes */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        whileInView={{ opacity: [0, 0.08, 0] }}
        viewport={{ once: false, amount: 0.5 }}
        transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
        className="absolute inset-0 bg-[#F5C400]/20"
      />

      {/* resting seam */}
      <div className="absolute inset-x-0 top-1/2 border-t border-white/10" />

      {/* the border "ignites" after the bolt passes */}
      <motion.div
        aria-hidden
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: [0, 0.55, 0.18] }}
        viewport={{ once: false, amount: 0.5 }}
        transition={{ duration: 0.9, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: fromLeft ? "left" : "right" }}
        className="absolute inset-x-0 top-1/2 h-px bg-[#F5C400] shadow-[0_0_14px_rgba(245,196,0,0.6)]"
      />

      {/* the jolt itself — a jagged bolt that draws across the seam */}
      <motion.svg
        aria-hidden
        viewBox="0 0 1000 40"
        preserveAspectRatio="none"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: [0, 1, 1, 0] }}
        viewport={{ once: false, amount: 0.5 }}
        transition={{ duration: 0.9, times: [0, 0.15, 0.7, 1], ease: "easeOut" }}
        className="absolute left-0 top-1/2 h-10 w-full -translate-y-1/2 overflow-visible"
      >
        <defs>
          <filter id={`dividerGlow-${direction}`} x="-5%" y="-120%" width="110%" height="340%">
            <feGaussianBlur stdDeviation="2.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* soft halo */}
        <motion.path
          d={path}
          fill="none"
          stroke="rgba(245,196,0,0.3)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter={`url(#dividerGlow-${direction})`}
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 0.5, ease: [0.7, 0, 0.84, 0] }}
        />
        {/* yellow mid channel */}
        <motion.path
          d={path}
          fill="none"
          stroke="#F5C400"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter={`url(#dividerGlow-${direction})`}
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 0.5, ease: [0.7, 0, 0.84, 0] }}
        />
        {/* hot white core */}
        <motion.path
          d={path}
          fill="none"
          stroke="#FFF7A3"
          strokeWidth="0.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 0.5, ease: [0.7, 0, 0.84, 0] }}
        />
        {/* forks flicker in as the bolt lands */}
        <motion.path
          d={forks}
          fill="none"
          stroke="#F5C400"
          strokeWidth="1"
          strokeLinecap="round"
          filter={`url(#dividerGlow-${direction})`}
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: [0, 0.6, 0] }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 0.4, delay: 0.28, ease: "easeOut" }}
        />
      </motion.svg>
    </div>
  );
}

function Reveal({
  children,
  delay = 0,
  amount = 0.25,
}: {
  children: ReactNode;
  delay?: number;
  amount?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 54, scale: 0.985, filter: "blur(14px)" }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: false, amount }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Nav — logo mark now lives up top, stuck to the wordmark            */
/* ------------------------------------------------------------------ */

function Nav() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 1.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-black px-5 py-3 md:px-8"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-3 text-xs font-black uppercase tracking-[0.38em] text-white md:text-sm">
          <img
            src="/chain-lightning-mark.png"
            alt=""
            className="h-7 w-7 shrink-0 object-contain drop-shadow-[0_0_14px_rgba(245,196,0,0.45)] md:h-8 md:w-8"
          />
          <span>
            Chain <span className="text-[#F5C400]">Lightning</span>
          </span>
        </a>
        <a
          href="#book"
          className="rounded-full bg-[#F5C400] px-6 py-3 text-xs font-black uppercase tracking-[0.22em] text-black shadow-[0_0_40px_rgba(245,196,0,0.28)] transition hover:scale-[1.03]"
        >
          Book Show
        </a>
      </div>
    </motion.nav>
  );
}

/* ------------------------------------------------------------------ */
/*  Hero — black stage → bolt strikes the ground → screen-wide flash   */
/*  → the section builds itself out of the dark                        */
/* ------------------------------------------------------------------ */

function StrikeBolt() {
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-0 z-40 h-full w-[240px] -translate-x-1/2"
      viewBox="0 0 240 1000"
      preserveAspectRatio="none"
      fill="none"
    >
      <defs>
        <filter id="strikeGlow" x="-80%" y="-10%" width="260%" height="120%">
          <feGaussianBlur stdDeviation="10" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* main channel */}
      <motion.path
        d="M128 0 L100 165 L138 188 L82 420 L128 448 L66 700 L116 724 L92 1000"
        stroke="#F5C400"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#strikeGlow)"
        initial={{ pathLength: 0, opacity: 1 }}
        animate={{ pathLength: 1, opacity: [1, 1, 1, 0] }}
        transition={{
          pathLength: { duration: 0.38, ease: [0.7, 0, 0.84, 0] },
          opacity: { duration: 1.05, times: [0, 0.55, 0.75, 1] },
        }}
      />
      {/* hot core */}
      <motion.path
        d="M128 0 L100 165 L138 188 L82 420 L128 448 L66 700 L116 724 L92 1000"
        stroke="#FFF7A3"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 1 }}
        animate={{ pathLength: 1, opacity: [1, 1, 0] }}
        transition={{
          pathLength: { duration: 0.38, ease: [0.7, 0, 0.84, 0] },
          opacity: { duration: 0.95, times: [0, 0.7, 1] },
        }}
      />
      {/* branches that flicker in as the bolt lands */}
      <motion.path
        d="M100 165 L48 250 M82 420 L150 520 M66 700 L26 800"
        stroke="#F5C400"
        strokeWidth="3.5"
        strokeLinecap="round"
        filter="url(#strikeGlow)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: [0, 0.9, 0] }}
        transition={{ duration: 0.5, delay: 0.22, ease: "easeOut" }}
      />
    </svg>
  );
}

function Hero() {
  const reduce = useReducedMotion();
  // 0 = black stage, 1 = strike + flash, 2 = build the section
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (reduce) {
      const t0 = setTimeout(() => setPhase(2), 0);
      return () => clearTimeout(t0);
    }
    const t1 = setTimeout(() => setPhase(1), 420);
    const t2 = setTimeout(() => setPhase(2), 420 + 850);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [reduce]);

  const built = phase >= 2;

  return (
    <section id="top" className="relative min-h-screen overflow-hidden bg-black">
      {/* the strike */}
      {phase === 1 && <StrikeBolt />}

      {/* screen-wide electricity flash on impact */}
      {phase >= 1 && !reduce && (
        <>
          <motion.div
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0, 0.9, 0.1, 0.5, 0] }}
            transition={{ duration: 1.0, times: [0, 0.36, 0.42, 0.56, 0.64, 1] }}
            className="pointer-events-none absolute inset-0 z-30 bg-[#FFF7A3] mix-blend-screen"
          />
          {[18, 46, 72].map((top, i) => (
            <motion.div
              key={top}
              aria-hidden
              initial={{ opacity: 0, scaleX: 0.4 }}
              animate={{ opacity: [0, 0.85, 0, 0.5, 0], scaleX: [0.4, 1, 1, 1, 1] }}
              transition={{ duration: 0.55, delay: 0.36 + i * 0.05, ease: "easeOut" }}
              style={{ top: `${top}%`, transformOrigin: i % 2 ? "right" : "left" }}
              className="pointer-events-none absolute inset-x-0 z-30 h-px bg-[#F5C400] shadow-[0_0_18px_#F5C400]"
            />
          ))}
          {/* ground impact */}
          <motion.div
            aria-hidden
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: [0, 1, 0.35], scaleX: [0, 1, 1] }}
            transition={{ duration: 0.7, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[2px] origin-center bg-[#F5C400] shadow-[0_0_60px_10px_rgba(245,196,0,0.55)]"
          />
          <motion.div
            aria-hidden
            initial={{ opacity: 0, scale: 0.3 }}
            animate={{ opacity: [0, 0.8, 0], scale: [0.3, 1.6, 2.1] }}
            transition={{ duration: 0.8, delay: 0.36, ease: "easeOut" }}
            className="pointer-events-none absolute bottom-[-90px] left-1/2 z-20 h-52 w-52 -translate-x-1/2 rounded-full bg-[#F5C400]/60 blur-3xl"
          />
        </>
      )}

      {/* the section builds itself out of the black */}
      <motion.div
        initial={false}
        animate={{ opacity: built ? 1 : 0 }}
        transition={{ duration: 0.6 }}
        className="absolute inset-0"
      >
        <div
          aria-hidden
          className="absolute inset-0 bg-cover bg-center opacity-[0.55]"
          style={{ backgroundImage: "url(/images/dojo-hero.jpg)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/45 to-black/85" />
        <motion.div
          initial={false}
          animate={{ opacity: built ? 1 : 0, scaleX: built ? 1 : 0 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-x-0 bottom-0 h-[1px] bg-[#F5C400]/35 shadow-[0_0_40px_#F5C400]"
        />
      </motion.div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-6">
        <motion.h1
          initial={false}
          animate={
            built
              ? { opacity: 1, y: 0, filter: "blur(0px)" }
              : { opacity: 0, y: 35, filter: "blur(14px)" }
          }
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-6xl text-center text-[clamp(3rem,8vw,7.8rem)] font-black uppercase leading-[0.9] tracking-[-0.03em] text-[#f4f1ea]"
        >
          You didn&apos;t open
          <br /> a dojo
          <br />
          <span className="text-[#F5C400]">to sit behind</span>
          <br />
          <span className="text-[#F5C400]">a laptop.</span>
        </motion.h1>
        <motion.p
          initial={false}
          animate={built ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7, delay: built ? 0.35 : 0 }}
          className="mt-8 max-w-xl text-center text-xl font-normal tracking-[-0.02em] text-white/70 md:text-2xl"
        >
          Let&apos;s get back on the mats.
        </motion.p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Cost / Transformation — electric split: laptop-stress vs the mats   */
/* ------------------------------------------------------------------ */

function CostTransformation() {
  return (
    <motion.section
      initial={{ opacity: 0.72, y: 44, scale: 0.985, filter: "blur(14px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: false, amount: 0.18 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="relative overflow-hidden border-y border-white/10 bg-black"
    >
      <div className="relative h-screen min-h-[600px] w-full">
        <LightningSplit
          leftComponent={
            <div className="relative h-full w-full">
              <div
                aria-hidden
                className="absolute inset-0 bg-cover bg-center contrast-110 brightness-[0.55]"
                style={{ backgroundImage: "url(/images/dojo-laptop.jpg)" }}
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/40" />
              <div className="relative z-10 flex h-full w-full items-start p-8 md:p-14">
                <h2 className="max-w-md text-[clamp(2.2rem,4vw,4.4rem)] font-black uppercase leading-[0.92] tracking-[-0.03em] text-white">
                  Time behind
                  <br /> a laptop is
                  <br />
                  <span className="text-[#F5C400]">time away</span>
                  <br />
                  <span className="text-[#F5C400]">from the mats.</span>
                </h2>
              </div>
            </div>
          }
          rightComponent={
            <div className="relative h-full w-full">
              <div
                aria-hidden
                className="absolute inset-0 bg-cover bg-center contrast-110 brightness-[0.6]"
                style={{ backgroundImage: "url(/images/dojo-mats.jpg)" }}
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/30" />
              <div className="relative z-10 flex h-full w-full items-end justify-end p-8 text-right md:p-14">
                <h2 className="max-w-md text-[clamp(2.2rem,4vw,4.4rem)] font-black uppercase leading-[0.92] tracking-[-0.03em] text-white">
                  Get back
                  <br />
                  <span className="text-[#F5C400]">to your</span>
                  <br />
                  <span className="text-[#F5C400]">students.</span>
                </h2>
              </div>
            </div>
          }
        />
      </div>
    </motion.section>
  );
}

/* ------------------------------------------------------------------ */
/*  Deliverables — tightened to one screen, logos removed,             */
/*  hover clearly signals "this opens"                                 */
/* ------------------------------------------------------------------ */

function Deliverables() {
  const [open, setOpen] = useState(-1);

  return (
    <motion.section
      initial={{ opacity: 0.72, y: 44, scale: 0.985, filter: "blur(14px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: false, amount: 0.18 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex flex-col overflow-hidden bg-black px-6 py-20 md:px-10 lg:min-h-screen lg:justify-center lg:py-24"
    >
      {/* image backdrop, matching the other sections */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-70 brightness-[0.95]"
        style={{ backgroundImage: "url(/images/dojo-deliverables.jpg)" }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/75" />
      {/* subtle corner glows so the black isn't flat */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(245,196,0,0.06),transparent_22%),radial-gradient(circle_at_bottom_right,rgba(245,196,0,0.06),transparent_22%)]"
      />

      <div className="relative mx-auto w-full max-w-7xl">
        {/* Big headline — the first thing the eye lands on */}
        <Reveal>
          <div>
            <p className="mb-5 text-xs font-black uppercase tracking-[0.32em] text-[#F5C400]">What you get</p>
            <h2 className="text-[clamp(4.5rem,11vw,11rem)] font-black uppercase leading-[0.86] tracking-[-0.04em]">
              Your dojo
              <br />
              <span className="text-[#F5C400]">ready to go.</span>
            </h2>
            <p className="mt-6 max-w-sm text-xl font-normal leading-tight text-white/66 md:text-2xl">
              Everything you need to move forward.
            </p>
          </div>
        </Reveal>

        {/* Horizontal tabs — kept compact, pushed further to the right */}
        <div className="mt-12 flex justify-end md:mt-16">
          <div className="w-full max-w-2xl lg:mr-[-2rem] xl:mr-[-5rem]">
            {deliverables.map((item, index) => {
              const active = open === index;
              return (
                <div
                  key={item.title}
                  className="border-b border-white/10 last:border-b-0"
                >
                  <button
                    onClick={() => setOpen(active ? -1 : index)}
                    aria-expanded={active}
                    className="group flex w-full cursor-pointer items-center justify-between gap-4 py-3 text-left transition-colors duration-300 hover:bg-white/[0.03]"
                  >
                    <span
                      style={{ transformOrigin: "left center" }}
                      className={`relative inline-block text-[clamp(1.9rem,3.6vw,3.6rem)] transition-all duration-300 ${
                        active
                          ? "translate-x-2 text-[#F5C400]"
                          : "group-hover:translate-x-2 group-hover:text-[#F5C400]"
                      }`}
                    >
                      {item.title}
                      <span
                        aria-hidden
                        className={`absolute -bottom-0.5 left-0 h-[2px] bg-[#F5C400] transition-all duration-300 ${
                          active ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                      />
                    </span>
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border text-2xl font-black text-[#F5C400] transition-all duration-300 md:h-11 md:w-11 md:text-3xl ${
                        active
                          ? "rotate-0 border-[#F5C400]/60 bg-[#F5C400]/10 shadow-[0_0_24px_rgba(245,196,0,0.25)]"
                          : "border-white/10 group-hover:rotate-90 group-hover:border-[#F5C400]/60 group-hover:bg-[#F5C400]/10 group-hover:shadow-[0_0_24px_rgba(245,196,0,0.25)]"
                      }`}
                    >
                      {active ? "−" : "+"}
                    </span>
                  </button>
                  <motion.div
                    initial={false}
                    animate={{ height: active ? "auto" : 0, opacity: active ? 1 : 0 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pb-6 pl-1 md:pl-4">
                      <ul className="space-y-2.5 text-base font-normal leading-6 text-white/70 md:text-lg md:leading-7">
                        {item.points.map((point) => (
                          <li key={point} className="flex gap-3">
                            <span aria-hidden className="mt-3 h-[2px] w-5 shrink-0 bg-[#F5C400]" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.section>
  );
}

/* ------------------------------------------------------------------ */
/*  Process — compact cards, text expands into the card on hover       */
/* ------------------------------------------------------------------ */

function Process() {
  return (
    <motion.section
      initial={{ opacity: 0.72, y: 44, scale: 0.985, filter: "blur(14px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: false, amount: 0.18 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="relative overflow-hidden border-y border-white/10 bg-[#050505] px-6 py-28 md:px-10"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[900px] bg-cover bg-top opacity-[0.5] brightness-[0.8]"
        style={{ backgroundImage: "url(/images/dojo-training.jpg)" }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050505]/80 via-black/40 to-[#050505]/95" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <Reveal>
          <p className="mb-8 text-xs font-black uppercase tracking-[0.32em] text-[#F5C400]">The Design Show</p>
          <h2 className="max-w-3xl text-[clamp(3.6rem,7vw,7.8rem)] font-black uppercase leading-[0.9] tracking-[-0.03em]">
            Book.
            <br /> Live Session.
            <br /> Launch.
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {steps.map(([num, title, text], index) => (
            <Reveal key={title} delay={index * 0.12}>
              <div className="group relative overflow-hidden rounded-[2rem] border border-[#F5C400]/20 bg-black/50 p-6 backdrop-blur-sm transition duration-300 hover:-translate-y-2 hover:border-[#F5C400]/70 hover:bg-[#F5C400]/10 hover:shadow-[0_0_70px_rgba(245,196,0,0.16)] md:p-7">
                <span className="absolute right-6 top-6 text-xs font-black tracking-[0.3em] text-[#F5C400]/50 transition group-hover:text-[#F5C400]">
                  {num}
                </span>
                <h3 className="mt-6 text-4xl font-black tracking-[-0.06em] md:text-5xl">{title}</h3>
                <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out group-hover:grid-rows-[1fr]">
                  <div className="overflow-hidden">
                    <p className="pt-4 text-base font-normal leading-6 text-white/80 md:text-lg">{text}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

/* ------------------------------------------------------------------ */
/*  CTA — the bookend. Black stage, two bolts strike the button,       */
/*  which stays glowing and convulsing with electricity.               */
/* ------------------------------------------------------------------ */

function CtaBolt({ side }: { side: "left" | "right" }) {
  const fromLeft = side === "left";
  // Sharp, high-amplitude zig-zag so it reads as a real bolt (like the hero),
  // not a gentle wave. Drawn in a 500x120 box; the button sits at the inner
  // edge (x=500 for the left bolt, x=0 for the right).
  const path = fromLeft
    ? "M0 60 L70 18 L104 74 L150 30 L196 92 L250 24 L300 86 L352 34 L404 96 L452 44 L500 60"
    : "M500 60 L430 18 L396 74 L350 30 L304 92 L250 24 L200 86 L148 34 L96 96 L48 44 L0 60";
  // forks that snap off the main channel at the sharp vertices
  const forks = fromLeft
    ? "M150 30 L128 -8 M250 24 L268 -14 M352 34 L338 -6 M196 92 L214 126 M300 86 L286 122"
    : "M350 30 L372 -8 M250 24 L232 -14 M148 34 L162 -6 M304 92 L286 126 M200 86 L214 122";

  return (
    <motion.svg
      aria-hidden
      viewBox="0 0 500 120"
      preserveAspectRatio="none"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 1, 0.9, 0] }}
      transition={{ duration: 0.6, times: [0, 0.1, 0.45, 0.7, 1], ease: "easeOut" }}
      className={`pointer-events-none absolute top-1/2 z-20 h-44 w-[46vw] -translate-y-1/2 overflow-visible ${
        fromLeft ? "right-full" : "left-full"
      }`}
    >
      <defs>
        <filter id={`ctaBoltGlow-${side}`} x="-20%" y="-80%" width="140%" height="260%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* soft outer halo */}
      <motion.path
        d={path}
        fill="none"
        stroke="rgba(245,196,0,0.5)"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter={`url(#ctaBoltGlow-${side})`}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.18, ease: [0.7, 0, 0.84, 0] }}
      />
      {/* yellow mid channel */}
      <motion.path
        d={path}
        fill="none"
        stroke="#F5C400"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter={`url(#ctaBoltGlow-${side})`}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.18, ease: [0.7, 0, 0.84, 0] }}
      />
      {/* hot white core */}
      <motion.path
        d={path}
        fill="none"
        stroke="#FFF7A3"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.18, ease: [0.7, 0, 0.84, 0] }}
      />
      {/* forks flicker in just after the channel lands */}
      <motion.path
        d={forks}
        fill="none"
        stroke="#F5C400"
        strokeWidth="2.5"
        strokeLinecap="round"
        filter={`url(#ctaBoltGlow-${side})`}
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: [0, 1, 0] }}
        transition={{ duration: 0.35, delay: 0.13, ease: "easeOut" }}
      />
    </motion.svg>
  );
}

/* crackling electric surges licking around the button's rounded pill edge */
function ButtonCurrents() {
  // viewBox maps to the button box (0..300 x, 0..60 y). The button is a pill
  // (radius 30). Only crackling filaments now — no steady outline band — so the
  // energy reads as surges around the edge, not a solid ring. They ride just
  // outside the edge and lick in and out; rounded caps throughout, nothing
  // shooting straight out.

  // Crackling filaments, mostly riding the outer line and licking in/out.
  // Shorter dur + gap than before so they fire more often and feel alive.
  const filaments = [
    // top rail, outside
    { d: "M28 -2 L66 3 L104 -4 L142 2 L180 -4 L218 3 L256 -2 Q300 0 302 30", delay: 0, dur: 0.6, gap: 1.1 },
    // top rail, inner counter-phase
    { d: "M40 4 L78 -2 L116 5 L154 -1 L192 5 L230 -1 L262 3", delay: 0.9, dur: 0.55, gap: 1.3 },
    // bottom rail, outside
    { d: "M272 62 L234 57 L196 64 L158 58 L120 64 L82 57 L44 62 Q0 60 -2 30", delay: 0.45, dur: 0.6, gap: 1.2 },
    // bottom rail, inner counter-phase
    { d: "M260 56 L222 62 L184 55 L146 61 L108 55 L70 61 L38 57", delay: 1.35, dur: 0.55, gap: 1.4 },
    // right cap tangle, licking around the curve
    { d: "M256 4 Q300 4 301 30 Q301 56 258 59 L270 47 Q286 30 268 13 Z", delay: 0.3, dur: 0.5, gap: 1.5 },
    // right cap, second thread
    { d: "M266 10 Q294 14 293 30 Q294 47 264 51", delay: 1.1, dur: 0.5, gap: 1.7 },
    // left cap tangle
    { d: "M44 56 Q0 56 -1 30 Q-1 4 42 1 L30 13 Q14 30 32 47 Z", delay: 0.7, dur: 0.5, gap: 1.5 },
    // left cap, second thread
    { d: "M34 50 Q6 46 7 30 Q6 13 36 9", delay: 1.6, dur: 0.5, gap: 1.7 },
    // a bright fast spark that races along the top outer edge
    { d: "M70 -3 L110 2 L150 -4 L190 2 L230 -3", delay: 2.0, dur: 0.32, gap: 1.9 },
    // a bright fast spark along the bottom outer edge
    { d: "M230 63 L190 58 L150 64 L110 58 L70 63", delay: 0.15, dur: 0.32, gap: 2.1 },
  ];

  return (
    <svg
      aria-hidden
      viewBox="0 0 300 60"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 z-40 h-full w-full overflow-visible"
    >
      <defs>
        <filter id="currentSoft" x="-50%" y="-160%" width="200%" height="420%">
          <feGaussianBlur stdDeviation="1" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* crackling filaments — more of them, firing more often */}
      {filaments.map((f) => (
        <g key={f.d}>
          <motion.path
            d={f.d}
            fill="none"
            stroke="#F5C400"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#currentSoft)"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: [0, 1, 1, 0], opacity: [0, 1, 0.65, 0] }}
            transition={{
              duration: f.dur,
              delay: f.delay,
              repeat: Infinity,
              repeatDelay: f.gap,
              ease: [0.7, 0, 0.84, 0],
            }}
          />
          <motion.path
            d={f.d}
            fill="none"
            stroke="#FFF7A3"
            strokeWidth="0.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: [0, 1, 1, 0], opacity: [0, 1, 0.75, 0] }}
            transition={{
              duration: f.dur,
              delay: f.delay,
              repeat: Infinity,
              repeatDelay: f.gap,
              ease: [0.7, 0, 0.84, 0],
            }}
          />
        </g>
      ))}
    </svg>
  );
}

function CTA() {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  // Fire only once the whole section has scrolled up to fill the screen —
  // so the strike + button appear right as the visitor lands on the bookend.
  const inView = useInView(ref, { once: true, amount: 0.9 });
  const [striking, setStriking] = useState(false); // bolts are travelling in
  const [struck, setStruck] = useState(false); // impact landed → button appears

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      const t0 = setTimeout(() => {
        setStriking(true);
        setStruck(true);
      }, 0);
      return () => clearTimeout(t0);
    }
    // The section is now filling the screen: bolts crack in right away, then
    // impact lands a beat later and the button snaps in.
    const tStrike = setTimeout(() => setStriking(true), 60);
    const tImpact = setTimeout(() => setStruck(true), 60 + 200); // bolts land
    return () => {
      clearTimeout(tStrike);
      clearTimeout(tImpact);
    };
  }, [inView, reduce]);

  return (
    <motion.section
      id="book"
      ref={ref}
      initial={{ opacity: 0.72, y: 44, scale: 0.985, filter: "blur(14px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: false, amount: 0.18 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="relative min-h-screen overflow-hidden bg-black px-6 py-32 text-center md:px-10 md:py-32"
    >
      {/* backdrop rises once the strike lands */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: struck ? 0.5 : 0 }}
        transition={{ duration: 1.2 }}
        className="absolute inset-0 bg-cover bg-center brightness-[0.75]"
        style={{ backgroundImage: "url(/images/dojo-cta.jpg)" }}
      />
      {/* darkening scrim keeps the text and button readable over the image */}
      <motion.div
        aria-hidden
        initial={{ opacity: 1 }}
        animate={{ opacity: struck ? 1 : 1 }}
        transition={{ duration: 1.2 }}
        className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black/85"
      />
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: struck ? 1 : 0 }}
        transition={{ duration: 1.2 }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_78%,rgba(245,196,0,0.12),transparent_42%)]"
      />

      <div className="relative z-10 mx-auto flex min-h-[72vh] max-w-6xl flex-col items-center justify-center">
        <Reveal>
          <h2 className="text-[clamp(3.8rem,8.5vw,9.4rem)] font-black uppercase leading-[0.9] tracking-[-0.03em]">
            Your next
            <br /> student
            <br />
            <span className="text-[#F5C400]">is waiting.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-8 text-2xl font-normal text-white/62">Let&apos;s get on it.</p>
        </Reveal>

        {/* strike zone: two bolts converge on the button */}
        <div className="relative mt-10">
          {striking && !reduce && (
            <>
              <CtaBolt side="left" />
              <CtaBolt side="right" />
            </>
          )}
          {struck && !reduce && (
            <>
              {/* impact burst on the button */}
              <motion.div
                aria-hidden
                initial={{ opacity: 0, scale: 0.4 }}
                animate={{ opacity: [0, 1, 0], scale: [0.4, 1.7, 2.2] }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="pointer-events-none absolute -inset-8 z-10 rounded-full bg-[#F5C400]/50 blur-2xl"
              />
              <motion.div
                aria-hidden
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.75, 0.1, 0.4, 0] }}
                transition={{ duration: 0.55 }}
                className="pointer-events-none fixed inset-0 z-10 bg-[#FFF7A3]/40 mix-blend-screen"
              />
            </>
          )}

          {/* Button + its electric crackle scale together as one unit on hover.
              This wrapper owns the hover scale (smooth grow/shrink, no bounce)
              and the gentle floaty drift once struck. */}
          <motion.div
            className="relative inline-block"
            initial={reduce ? false : { opacity: 0 }}
            animate={
              reduce
                ? { opacity: 1 }
                : struck
                ? {
                    opacity: 1,
                    y: [0, -5, 0, -3, 0],
                  }
                : { opacity: 0 }
            }
            whileHover={reduce ? undefined : { scale: 1.06 }}
            transition={
              struck && !reduce
                ? {
                    opacity: { duration: 0.18 },
                    scale: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
                    y: { duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 0.4 },
                  }
                : { duration: 0.35, ease: [0.16, 1, 0.3, 1] }
            }
          >
            {/* residual crackling lightning hugging the button — scales with it */}
            {struck && !reduce && <ButtonCurrents />}

            <motion.a
              href="https://www.chain-lightning.com/"
              target="_blank"
              rel="noreferrer"
              animate={
                struck && !reduce
                  ? {
                      boxShadow: [
                        "0 0 20px rgba(245,196,0,0.4)",
                        "0 0 44px rgba(245,196,0,0.8)",
                        "0 0 26px rgba(245,196,0,0.5)",
                        "0 0 48px rgba(245,196,0,0.85)",
                        "0 0 20px rgba(245,196,0,0.4)",
                      ],
                    }
                  : { boxShadow: "0 0 12px rgba(245,196,0,0.18)" }
              }
              whileTap={{ scale: 0.98 }}
              transition={
                struck && !reduce
                  ? { boxShadow: { duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 0.4 } }
                  : { duration: 0.4 }
              }
              className="relative z-30 inline-flex rounded-full bg-[#F5C400] px-8 py-4 text-sm font-bold uppercase tracking-[0.25em] text-black"
            >
              Book Your Design Show
            </motion.a>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}

export default function Home() {
  return (
    <main className={`${afacadFlux.className} min-h-screen bg-black text-[#f4f1ea] selection:bg-[#F5C400] selection:text-black`}>
      <Nav />

      <Hero />

      <LightningDivider direction="left" />

      <Process />

      <LightningDivider direction="right" />

      <Deliverables />

      <LightningDivider direction="left" />

      <CostTransformation />

      <CTA />
    </main>
  );
}