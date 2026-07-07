"use client";

import HeroStrike from "@/components/HeroStrike";
import BoltDivider from "@/components/BoltDivider";
import CtaStrike from "@/components/CtaStrike";
import ElectricButton from "@/components/ElectricButton";
import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Afacad_Flux } from "next/font/google";

const afacadFlux = Afacad_Flux({ subsets: ["latin"], weight: ["400", "700", "900"] });

const burdens = ["Emails", "Facebook", "Website edits", "Bookings", "Admin"];
const returns = ["Teaching", "Coaching", "Rolling", "Students", "Community"];

const deliverables = [
  {
    title: "Website",
    points: [
      "A page built to turn visitors into trial students.",
      "Class schedule, offer, proof, and booking path.",
      "Mobile-first layout for people browsing fast.",
    ],
  },
  {
    title: "Brand",
    points: [
      "A sharper identity that makes your dojo feel credible.",
      "Visual direction for posts, ads, and announcements.",
      "Messaging that feels serious without sounding corporate.",
    ],
  },
  {
    title: "Content",
    points: [
      "Simple campaign ideas for trial classes and signups.",
      "Social copy your team can actually use.",
      "Hooks that speak to beginners, parents, and competitors.",
    ],
  },
  {
    title: "Strategy",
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

function Nav() {
  return (
    <nav className="fixed left-1/2 top-5 z-50 w-[min(92vw,1280px)] -translate-x-1/2 rounded-full border border-white/10 bg-black/70 px-5 py-3 backdrop-blur-xl md:px-7">
      <div className="flex items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-2.5 text-xs font-black uppercase tracking-[0.38em] text-white md:text-sm">
          <img
            src="/chain-lightning-mark.png"
            alt=""
            aria-hidden
            className="h-6 w-6 object-contain drop-shadow-[0_0_10px_rgba(245,196,0,0.6)]"
          />
          Chain <span className="text-[#F5C400]">Lightning</span>
        </a>
        <a
          href="#book"
          className="rounded-full bg-[#F5C400] px-6 py-3 text-xs font-black uppercase tracking-[0.22em] text-black shadow-[0_0_40px_rgba(245,196,0,0.28)] transition hover:scale-[1.03]"
        >
          Book Show
        </a>
      </div>
    </nav>
  );
}

function Hero() {
  const [struck, setStruck] = useState(false);

  return (
    <section id="top" className="relative min-h-screen overflow-hidden bg-black">
      <HeroStrike onDone={() => setStruck(true)} />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_74%_30%,rgba(245,196,0,0.10),transparent_32%),radial-gradient(circle_at_10%_75%,rgba(245,196,0,0.10),transparent_28%)]" />
      <div className="absolute inset-x-0 bottom-0 h-[1px] bg-[#F5C400]/35 shadow-[0_0_40px_#F5C400]" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: 35, filter: "blur(16px)" }}
          animate={struck ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-6xl text-[clamp(3rem,8vw,7.8rem)] font-black uppercase leading-[0.9] tracking-[-0.03em] text-[#f4f1ea]"
        >
          You didn&apos;t
          <br /> open
          <br /> a dojo
          <br />
          <span className="text-[#F5C400]">to sit behind</span>
          <br />
          <span className="text-[#F5C400]">a laptop.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={struck ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-8 max-w-xl text-center text-xl font-normal tracking-[-0.02em] text-white/70 md:text-2xl"
        >
          Let&apos;s get back on the mats.
        </motion.p>
      </div>
    </section>
  );
}

function CostTransformation() {
  return (
    <motion.section
      initial={{ opacity: 0.72, y: 44, scale: 0.985, filter: "blur(14px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: false, amount: 0.18 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="relative overflow-hidden border-y border-white/10 bg-[#050505] px-6 py-32 md:px-10 md:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <h2 className="text-[clamp(2.8rem,5.8vw,6.6rem)] font-black uppercase leading-[0.86] tracking-[-0.03em]">
            Time behind
            <br />a laptop
            <br />
            <span className="text-[#F5C400]">is time away</span>
            <br />
            <span className="text-[#F5C400]">from your students.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.035] shadow-[0_0_80px_rgba(245,196,0,0.08)]">
            <img
              src="/images/dojo-laptop.jpg"
              alt=""
              className="h-[360px] w-full object-cover grayscale contrast-125 brightness-75"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-xs font-black uppercase tracking-[0.28em] text-[#F5C400]">
                The hidden cost
              </p>
              <p className="mt-2 max-w-md text-xl font-normal leading-tight text-white/75">
                Every admin task pulls attention away from the people on the mats.
              </p>
            </div>
          </div>
        </Reveal>
        <div className="lg:col-span-2 grid gap-8 md:grid-cols-2">
          <Reveal delay={0.15}>
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.035] p-7">
              <p className="mb-8 text-xs font-black uppercase tracking-[0.28em] text-white/35">What pulls you away</p>
              <div className="space-y-5">
                {burdens.map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false }}
                    transition={{ delay: index * 0.08, duration: 0.45 }}
                    className="flex items-center gap-4 text-2xl font-black text-white/48 md:text-3xl"
                  >
                    <span className="text-white/25">×</span>
                    {item}
                  </motion.div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="rounded-[2rem] border border-[#F5C400]/30 bg-[#F5C400]/10 p-7 shadow-[0_0_60px_rgba(245,196,0,0.10)]">
              <p className="mb-8 text-xs font-black uppercase tracking-[0.28em] text-[#F5C400]">What you return to</p>
              <div className="space-y-5">
                {returns.map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false }}
                    transition={{ delay: 0.25 + index * 0.08, duration: 0.45 }}
                    className="flex items-center gap-4 text-2xl font-black text-white md:text-3xl"
                  >
                    <span className="text-[#F5C400]">✓</span>
                    {item}
                  </motion.div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <Reveal delay={0.2}>
        <div className="relative z-10 mx-auto mt-28 max-w-6xl text-center">
          <h2 className="text-[clamp(3.6rem,8.5vw,9rem)] font-black uppercase leading-[0.9] tracking-[-0.03em]">
            Get back
            <br />
            <span className="text-[#F5C400]">to your students.</span>
          </h2>
          <p className="mt-8 text-2xl font-normal text-white/60">We&apos;ll take care of it.</p>
        </div>
      </Reveal>
    </motion.section>
  );
}

function Deliverables() {
  const [open, setOpen] = useState(0);

  return (
    <motion.section
      initial={{ opacity: 0.72, y: 44, scale: 0.985, filter: "blur(14px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: false, amount: 0.18 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="relative overflow-hidden bg-black px-6 py-24 md:px-10 md:py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.72fr_1.28fr]">
        <Reveal>
          <div className="sticky top-28">
            <p className="mb-8 text-xs font-black uppercase tracking-[0.32em] text-[#F5C400]">What you get</p>
            <h2 className="text-[clamp(3.8rem,7vw,8rem)] font-black uppercase leading-[0.9] tracking-[-0.03em]">
              Your dojo
              <br />
              <span className="text-[#F5C400]">ready to go.</span>
            </h2>
            <p className="mt-7 max-w-sm text-2xl font-normal leading-tight text-white/66">
              Everything you need to move forward.
            </p>
          </div>
        </Reveal>

        <div className="space-y-0 border-y border-white/10">
          {deliverables.map((item, index) => {
            const active = open === index;
            return (
              <div key={item.title} className="border-b border-white/10 last:border-b-0">
                <button
                  onClick={() => setOpen(active ? -1 : index)}
                  className={`group flex w-full items-center justify-between gap-6 py-6 text-left transition-colors md:py-7 ${
                    active ? "" : "hover:bg-white/[0.03]"
                  }`}
                >
                  <div className="flex items-center gap-5 px-2 md:px-4">
                    <span
                      className={`text-[clamp(2.6rem,5vw,5.6rem)] transition-colors ${
                        active ? "text-[#F5C400]" : "text-white group-hover:text-[#F5C400]/80"
                      }`}
                    >
                      {item.title}
                    </span>
                  </div>
                  <span
                    className={`mr-2 grid h-11 w-11 shrink-0 place-items-center rounded-full border text-3xl font-black transition-all md:mr-4 ${
                      active
                        ? "rotate-45 border-[#F5C400] text-[#F5C400]"
                        : "border-white/20 text-white/60 group-hover:border-[#F5C400]/60 group-hover:text-[#F5C400]"
                    }`}
                  >
                    +
                  </span>
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: active ? "auto" : 0, opacity: active ? 1 : 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pb-8 pl-4 md:pl-8">
                    <ul className="space-y-3 text-xl font-normal leading-8 text-white/70 md:text-2xl">
                      {item.points.map((point) => (
                        <li key={point} className="flex gap-4">
                          <span className="mt-1 text-[#F5C400]">▸</span>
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
    </motion.section>
  );
}

function Process() {
  return (
    <motion.section
      initial={{ opacity: 0.72, y: 44, scale: 0.985, filter: "blur(14px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: false, amount: 0.18 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="relative overflow-hidden border-y border-white/10 bg-[#050505] px-6 py-24 md:px-10 md:py-24"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(245,196,0,0.10),transparent_35%)]" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <Reveal>
          <p className="mb-8 text-xs font-black uppercase tracking-[0.32em] text-[#F5C400]">The Design Show</p>
          <h2 className="max-w-3xl text-[clamp(3.6rem,7vw,7.8rem)] font-black uppercase leading-[0.9] tracking-[-0.03em]">
            Book.
            <br /> Live Session.
            <br /> Launch.
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {steps.map(([num, title, text], index) => (
            <Reveal key={title} delay={index * 0.12}>
              <div className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#F5C400]/20 bg-white/[0.035] p-6 transition duration-300 hover:-translate-y-1.5 hover:border-[#F5C400]/70 hover:bg-[#F5C400]/[0.08] hover:shadow-[0_0_60px_rgba(245,196,0,0.14)]">
                <span className="text-sm font-black tracking-[0.3em] text-[#F5C400]/70">{num}</span>
                <h3 className="mt-2 text-3xl font-black tracking-[-0.05em] md:text-4xl">{title}</h3>
                <p className="mt-4 text-base font-normal leading-6 text-white/70">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

function CTA() {
  return (
    <section
      id="book"
      className="relative min-h-screen overflow-hidden bg-black px-6 py-32 text-center md:px-10 md:py-32"
    >
      <CtaStrike />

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
        <Reveal delay={0.22}>
          <ElectricButton />
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main className={`${afacadFlux.className} min-h-screen bg-black text-[#f4f1ea] selection:bg-[#F5C400] selection:text-black`}>
      <Nav />

      <Hero />

      <BoltDivider direction="left" />

      <CostTransformation />

      <BoltDivider direction="right" />

      <Deliverables />

      <BoltDivider direction="left" />

      <Process />

      <CTA />
    </main>
  );
}
