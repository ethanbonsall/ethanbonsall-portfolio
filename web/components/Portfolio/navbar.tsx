"use client";
import { useEffect, useRef, useState } from "react";
import Logo from "@/components/nameLogo";
import clsx from "clsx";
import {
  GraduationCap,
  FolderKanban,
  Briefcase,
  Cpu,
  Download,
  Home,
  Gamepad2,
} from "lucide-react";

const navItems = [
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "skills", label: "Skills", icon: Cpu },
];

const NavBar = () => {
  const [activeSection, setActiveSection] = useState<string>("");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Publish resting nav height once so the hero fills the remaining viewport.
  useEffect(() => {
    const publishNavHeight = () => {
      const height = navRef.current?.offsetHeight;
      if (height) {
        document.documentElement.style.setProperty(
          "--nav-height",
          `${height}px`
        );
      }
    };

    publishNavHeight();
    window.addEventListener("resize", publishNavHeight);
    return () => window.removeEventListener("resize", publishNavHeight);
  }, []);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const threshold = (navRef.current?.offsetHeight ?? 0) + 40;
      let current = "";
      let closestTop = -Infinity;

      for (const { id } of navItems) {
        const el = document.getElementById(id);
        if (!el) continue;

        const { top } = el.getBoundingClientRect();
        if (top <= threshold && top > closestTop) {
          closestTop = top;
          current = id;
        }
      }

      setActiveSection(current);

      const maxScroll = 240;
      const progress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
      setScrollProgress(progress);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    update();

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Purely transform/width/radius interpolation with fixed vertical height so
  // scrolling never triggers layout jumps or sticky reflow jitter.
  const translateY = isMobile ? 0 : scrollProgress * 12;
  const desktopWidthPct = 100 - scrollProgress * 12; // 100% -> 88%
  const borderRadius = isMobile ? 0 : scrollProgress * 999;

  return (
    <nav
      ref={navRef}
      className="sticky top-0 z-50 w-full flex justify-center pointer-events-none"
    >
      <div
        className={clsx(
          "pointer-events-auto backdrop-blur-xl h-16 flex items-center",
          isMobile
            ? "w-full bg-neutral-950/85 border-b border-white/10 px-3"
            : "bg-neutral-950/80 border px-6 lg:px-10"
        )}
        style={
          isMobile
            ? undefined
            : {
                width: `${desktopWidthPct}%`,
                maxWidth: scrollProgress > 0.02 ? `${1440 - scrollProgress * 416}px` : "100%",
                transform: `translate3d(0, ${translateY}px, 0)`,
                borderRadius: `${borderRadius}px`,
                borderColor: `rgba(255, 255, 255, ${0.08 + scrollProgress * 0.06})`,
                boxShadow:
                  scrollProgress > 0.05
                    ? `0 10px 30px -10px rgba(0, 0, 0, ${0.55 * scrollProgress}), 0 0 20px -8px rgba(16, 185, 129, ${0.18 * scrollProgress})`
                    : "none",
              }
        }
      >
        <div className="w-full max-w-6xl mx-auto flex items-center justify-between gap-2">
          {/* Left: Monogram + Nav Links */}
          <div className="flex items-center gap-1.5 sm:gap-6 min-w-0">
            <Logo />

            <div className="flex items-center gap-0.5 sm:gap-1.5">
              {navItems.map(({ id, label, icon: Icon }) => {
                const isActive = activeSection === id;
                return (
                  <a
                    key={id}
                    href={`#${id}`}
                    aria-label={label}
                    className={clsx(
                      "flex items-center justify-center rounded-full p-2 sm:px-3.5 sm:py-1.5 text-sm font-medium transition-colors duration-200",
                      isActive
                        ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                        : "text-text/75 hover:text-text hover:bg-white/[0.06] border border-transparent"
                    )}
                  >
                    <Icon className="w-4 h-4 md:hidden" />
                    <span className="hidden md:inline">{label}</span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right: Action Links */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <a
              href="https://tools.ethanbonsall.com/calibrate"
              target="_blank"
              rel="noopener noreferrer"
              title="Daily Game"
              aria-label="Open Daily Game"
              className="hidden md:inline-flex items-center gap-1.5 h-9 px-3 rounded-full border border-white/10 bg-white/[0.04] text-text/80 hover:text-emerald-300 hover:border-emerald-500/40 hover:bg-emerald-500/10 transition-colors duration-200 text-xs sm:text-sm font-medium"
            >
              <Gamepad2 className="w-4 h-4 text-emerald-400" />
              <span className="hidden lg:inline">Daily Game</span>
            </a>

            <a
              href="https://tools.ethanbonsall.com"
              target="_blank"
              rel="noopener noreferrer"
              title="Homebase"
              aria-label="Open Homebase"
              className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3 rounded-full border border-white/10 bg-white/[0.04] text-text/80 hover:text-emerald-300 hover:border-emerald-500/40 hover:bg-emerald-500/10 transition-colors duration-200 text-xs sm:text-sm font-medium"
            >
              <Home className="w-4 h-4 text-emerald-400" />
              <span className="hidden lg:inline">Homebase</span>
            </a>

            <a
              href="/Ethan-Bonsall-Resume.pdf"
              download
              aria-label="Download Resume"
              className="inline-flex items-center justify-center gap-1.5 h-8 w-8 sm:w-auto sm:h-9 sm:px-3.5 rounded-full border border-emerald-500/40 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500 hover:text-neutral-950 transition-colors duration-200 text-xs sm:text-sm font-semibold"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Resume</span>
            </a>

            <a
              href="https://www.linkedin.com/in/ethanbonsall/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-white/10 bg-white/[0.04] text-text/75 hover:text-white hover:border-white/25 hover:bg-white/10 transition-colors duration-200"
            >
              <svg
                className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>

            <a
              href="https://github.com/ethanbonsall"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-white/10 bg-white/[0.04] text-text/75 hover:text-white hover:border-white/25 hover:bg-white/10 transition-colors duration-200"
            >
              <svg
                className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5c.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34c-.46-1.16-1.11-1.47-1.11-1.47c-.91-.62.07-.6.07-.6c1 .07 1.53 1.03 1.53 1.03c.87 1.52 2.34 1.07 2.91.83c.09-.65.35-1.09.63-1.34c-2.22-.25-4.55-1.11-4.55-4.92c0-1.11.38-2 1.03-2.71c-.1-.25-.45-1.29.1-2.64c0 0 .84-.27 2.75 1.02c.79-.22 1.65-.33 2.5-.33c.85 0 1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02c.55 1.35.2 2.39.1 2.64c.65.71 1.03 1.6 1.03 2.71c0 3.82-2.34 4.66-4.57 4.91c.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
