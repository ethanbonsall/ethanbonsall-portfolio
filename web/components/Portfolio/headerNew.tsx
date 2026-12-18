/* eslint-disable @next/next/no-img-element */
"use client";
import profilePic from "@/public/assets/image.jpeg";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const MIN_SIDE_INSET_VW = 8;
const HERO_HALF_WIDTH_PX = 438;
// Keep the hero content tightly grouped in the center on wide screens while
// guaranteeing the avatar starts at exact 50vw before the split animation.
const SIDE_INSET_CSS = `max(${MIN_SIDE_INSET_VW}vw, calc(50vw - ${HERO_HALF_WIDTH_PX}px))`;
const CENTER_SHIFT_CSS = `min(${50 - MIN_SIDE_INSET_VW}vw, ${HERO_HALF_WIDTH_PX}px)`;
const EASE = [0.16, 1, 0.3, 1] as const;
const EASE_CSS = "cubic-bezier(0.16, 1, 0.3, 1)";
const SLIDE_DURATION = 1.8;
const TEXT_FADE_DELAY = 0.1;

const Header = () => {
  const [stats, setStats] = useState({ projects: 0, experience: 0, tech: 0 });
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const revealTimer = setTimeout(() => setRevealed(true), 650);
    return () => clearTimeout(revealTimer);
  }, []);

  useEffect(() => {
    if (!revealed) return;

    const duration = 1500;
    const steps = 50;
    const interval = duration / steps;
    const targets = { projects: 11, experience: 3, tech: 20 };
    let step = 0;

    const timer = setInterval(() => {
      step += 1;
      const progress = Math.min(step / steps, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setStats({
        projects: Math.round(targets.projects * eased),
        experience: Math.round(targets.experience * eased),
        tech: Math.round(targets.tech * eased),
      });

      if (step >= steps) {
        clearInterval(timer);
        setStats(targets);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [revealed]);

  return (
    <section className="relative w-full max-w-full overflow-hidden animated-gradient tech-grid text-text h-[calc(100svh-var(--nav-height,4rem))]">
      {/* Subtle bottom fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" />

      {/* Desktop — avatar starts dead-center in viewport, then slides left as text reveals */}
      <div
        className="hidden md:flex h-full w-full items-center justify-between gap-8 lg:gap-12"
        style={{
          paddingLeft: SIDE_INSET_CSS,
          paddingRight: SIDE_INSET_CSS,
        }}
      >
        <div
          className="relative z-10 shrink-0"
          style={{
            transform: revealed
              ? "translateX(0)"
              : `translateX(calc(${CENTER_SHIFT_CSS} - 50%))`,
            transition: `transform ${SLIDE_DURATION}s ${EASE_CSS}`,
          }}
        >
          <div className="relative">
            <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-emerald-500/25 via-teal-400/15 to-transparent blur-2xl opacity-80" />
            <img
              src={profilePic.src}
              alt="Ethan Bonsall"
              className="relative w-48 h-48 lg:w-60 lg:h-60 xl:w-72 xl:h-72 rounded-full object-cover border-2 border-emerald-500/60 glow-effect"
            />
          </div>
        </div>

        <div
          className="relative z-10 w-fit max-w-[min(58%,38rem)]"
          style={{
            transform: revealed
              ? "translateX(0)"
              : `translateX(calc(50% - ${CENTER_SHIFT_CSS}))`,
            opacity: revealed ? 1 : 0,
            transition: `transform ${SLIDE_DURATION}s ${EASE_CSS}, opacity 1s ease-out ${TEXT_FADE_DELAY}s`,
          }}
        >
          <div className="mb-2 text-primary text-sm lg:text-base font-mono tracking-wide">
            Software Engineer
          </div>

          <h1 className="text-3xl lg:text-4xl xl:text-5xl font-sans font-extrabold tracking-tight leading-[1.1] lg:whitespace-nowrap">
            <span className="text-text">Hello, I&apos;m </span>
            <span className="gradient-text">Ethan Bonsall</span>
          </h1>

          <p className="text-text/60 text-xs lg:text-sm xl:text-[15px] font-mono mt-3">
            UNC Chapel Hill &middot; 3.7 GPA &middot; Computer Science &amp; Data Science
          </p>

          <div className="grid grid-cols-3 gap-3 lg:gap-4 mt-7 w-full">
            <div className="glass-card px-4 py-3.5 rounded-xl text-center">
              <div className="text-2xl lg:text-3xl font-bold gradient-text tabular-nums">
                {stats.projects}+
              </div>
              <div className="text-xs text-text/65 mt-1 whitespace-nowrap">
                Projects
              </div>
            </div>
            <div className="glass-card px-4 py-3.5 rounded-xl text-center">
              <div className="text-2xl lg:text-3xl font-bold gradient-text tabular-nums">
                {stats.experience}+
              </div>
              <div className="text-xs text-text/65 mt-1 whitespace-nowrap">
                Years Experience
              </div>
            </div>
            <div className="glass-card px-4 py-3.5 rounded-xl text-center">
              <div className="text-2xl lg:text-3xl font-bold gradient-text tabular-nums">
                {stats.tech}+
              </div>
              <div className="text-xs text-text/65 mt-1 whitespace-nowrap">
                Technologies
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile */}
      <div className="flex md:hidden h-full w-full flex-col items-center justify-center gap-6 px-6">
        <motion.div
          initial={{ y: 24 }}
          animate={{ y: revealed ? 0 : 24 }}
          transition={{ duration: SLIDE_DURATION, ease: EASE }}
          className="relative shrink-0"
        >
          <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-emerald-500/25 via-teal-400/15 to-transparent blur-xl opacity-80" />
          <img
            src={profilePic.src}
            alt="Ethan Bonsall"
            className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full object-cover border-2 border-emerald-500/60 glow-effect"
          />
        </motion.div>

        <motion.div
          className="flex flex-col items-center text-center max-w-md"
          initial={{ opacity: 0, y: 28 }}
          animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
          transition={{
            default: { duration: SLIDE_DURATION, ease: EASE },
            opacity: { duration: 1, delay: TEXT_FADE_DELAY, ease: "easeOut" },
          }}
        >
          <div className="mb-2 text-primary text-sm font-mono">
            Software Engineer
          </div>
          <h1 className="text-2xl sm:text-3xl font-sans font-extrabold tracking-tight leading-tight">
            <span className="text-text">Hello, I&apos;m </span>
            <span className="gradient-text">Ethan Bonsall</span>
          </h1>
          <p className="text-text/60 text-xs sm:text-sm font-mono mt-2.5">
            UNC Chapel Hill &middot; 3.7 GPA &middot; CS &amp; Data Science
          </p>

          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mt-6">
            <div className="glass-card px-4 py-2.5 rounded-xl text-center min-w-[88px]">
              <div className="text-xl sm:text-2xl font-bold gradient-text tabular-nums">
                {stats.projects}+
              </div>
              <div className="text-[11px] text-text/65 mt-0.5 whitespace-nowrap">
                Projects
              </div>
            </div>
            <div className="glass-card px-4 py-2.5 rounded-xl text-center min-w-[88px]">
              <div className="text-xl sm:text-2xl font-bold gradient-text tabular-nums">
                {stats.experience}+
              </div>
              <div className="text-[11px] text-text/65 mt-0.5 whitespace-nowrap">
                Years Exp
              </div>
            </div>
            <div className="glass-card px-4 py-2.5 rounded-xl text-center min-w-[88px]">
              <div className="text-xl sm:text-2xl font-bold gradient-text tabular-nums">
                {stats.tech}+
              </div>
              <div className="text-[11px] text-text/65 mt-0.5 whitespace-nowrap">
                Technologies
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Header;
