"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { hero, nav, site } from "@/lib/content";
import { ease, intro } from "@/lib/motion";

/**
 * Top navigation.
 * - At the top of the page: an editorial masthead — wordmark, status line, stacked link index.
 * - Once scrolled: a compact bar; the stacked index folds into a single row (layout animation).
 * - Scrolling down hides the bar, scrolling up brings it back.
 * - Below 768px: a full-screen menu with focus handling, Escape to close and a scroll lock.
 */
export function SiteNav() {
  const reduce = useReducedMotion() ?? false;
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const lastY = useRef(0);
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = lastY.current;
    lastY.current = y;
    setScrolled(y > 40);
    // Hide only after the hero has started to move, and only on a deliberate downward scroll.
    if (y > 160 && y - prev > 4) setHidden(true);
    else if (prev - y > 4 || y <= 160) setHidden(false);
  });

  // Menu: scroll lock, Escape, focus in on open / back to the button on close, Tab kept inside.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const main = document.querySelector("main");
    main?.setAttribute("inert", "");
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return setOpen(false);
      if (e.key !== "Tab" || !menuRef.current) return;
      const items = [buttonRef.current, ...menuRef.current.querySelectorAll<HTMLElement>("a")].filter(Boolean) as HTMLElement[];
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    // The menu exists below 768px only: close it if the window grows past that.
    const wide = window.matchMedia("(min-width: 768px)");
    const onWide = () => wide.matches && setOpen(false);

    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    const button = buttonRef.current;
    return () => {
      root.style.overflow = "";
      main?.removeAttribute("inert");
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      button?.focus();
    };
  }, [open]);

  // Always the same props on server and client; MotionConfig drops the movement for reduced motion.
  const enter = (i: number) => ({
    initial: { opacity: 0, y: -14 },
    animate: { opacity: 1, y: 0 },
    transition: { delay: intro.nav + i * 0.06, duration: 0.9, ease },
  });

  const compact = scrolled && !open;

  return (
    <>
      <motion.header
        animate={{ y: hidden && !open ? "-100%" : "0%" }}
        transition={{ duration: reduce ? 0 : 0.6, ease }}
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500 ${
          compact ? "border-line bg-ink/75 backdrop-blur-xl" : "pointer-events-none border-transparent"
        }`}
      >
        <nav
          aria-label="Primary"
          className={`px-gutter pointer-events-none flex justify-between transition-[padding] duration-500 ease-cine *:pointer-events-auto ${
            compact ? "items-center py-3.5" : "items-start py-5 lg:py-7"
          }`}
        >
          <motion.div {...enter(0)}>
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className={`block font-semibold leading-none tracking-[-0.035em] transition-[font-size] duration-500 ease-cine ${
                compact ? "text-[1.25rem]" : "text-[1.375rem] sm:text-[1.625rem]"
              }`}
            >
              Nisha Krishnan<span className="text-accent">.</span>
              <span className="sr-only"> — home</span>
            </Link>
          </motion.div>

          {/* Status line — desktop masthead only */}
          <motion.ul
            {...enter(1)}
            aria-label="At a glance"
            className={`label hidden items-center gap-6 pt-2 text-fg-2 transition-opacity duration-500 lg:flex ${
              compact ? "pointer-events-none opacity-0" : ""
            }`}
          >
            <li className="flex items-center gap-2.5">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-2 opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex size-1.5 rounded-full bg-accent-2" />
              </span>
              {hero.facts[0]}
            </li>
            <li aria-hidden className="h-3 w-px bg-line" />
            <li>{hero.facts[1]}</li>
          </motion.ul>

          {/* Tablet & desktop links: a stacked index at the top, one row once scrolled */}
          <ul className={`hidden md:flex ${compact ? "flex-row items-center gap-7" : "flex-col items-end gap-1.5"}`}>
            {nav.map((item, i) => (
              <motion.li key={item.href} layout={!reduce} transition={{ layout: { duration: 0.6, ease } }}>
                <motion.div {...enter(2 + i)}>
                  <Link
                    href={item.href}
                    className="label group relative flex items-center gap-2 py-1 text-fg/75 transition-colors duration-300 hover:text-fg focus-visible:text-fg"
                  >
                    <span
                      aria-hidden
                      className={`h-px w-0 bg-accent-2 transition-[width] duration-500 ease-cine group-hover:w-5 group-focus-visible:w-5 ${
                        compact ? "hidden" : ""
                      }`}
                    />
                    <span className="relative">
                      {item.label}
                      {/* Compact bar: underline draws in from the left */}
                      <span
                        aria-hidden
                        className={`absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-accent-2 transition-transform duration-500 ease-cine group-hover:scale-x-100 ${
                          compact ? "" : "hidden"
                        }`}
                      />
                    </span>
                  </Link>
                </motion.div>
              </motion.li>
            ))}
          </ul>

          {/* Mobile menu button */}
          <motion.button
            {...enter(2)}
            ref={buttonRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu"
            className="label relative z-10 -mr-2 flex h-11 min-w-11 items-center gap-3 px-2 md:hidden"
          >
            {open ? "Close" : "Menu"}
            <span aria-hidden className="relative block h-2.5 w-5">
              <span
                className={`absolute left-0 top-0 h-px w-5 bg-fg transition-transform duration-500 ease-cine ${
                  open ? "translate-y-[5px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-px w-5 bg-fg transition-transform duration-500 ease-cine ${
                  open ? "-translate-y-[4px] -rotate-45" : ""
                }`}
              />
            </span>
          </motion.button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={menuRef}
            id="menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease }}
            className="px-gutter fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ink-2 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-24 md:hidden"
          >
            <span aria-hidden className="pointer-events-none absolute right-[-30%] top-[-10%] aspect-square w-[120%] bg-[radial-gradient(closest-side,rgb(65_105_225/0.18),transparent)]" />

            <p className="label relative text-fg-2">Index</p>
            <ul className="relative mt-4 flex flex-col">
              {nav.map((item, i) => (
                <li key={item.href} className="overflow-hidden border-b border-line">
                  <motion.div
                    initial={reduce ? false : { y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.2 + i * 0.06, duration: 0.8, ease }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-baseline justify-between py-3.5"
                    >
                      <span className="headline text-[clamp(2.25rem,11vw,3rem)] transition-colors group-active:text-accent-2">
                        {item.label}
                      </span>
                      <span className="label text-fg-2">0{i + 1}</span>
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.6, ease }}
              className="relative mt-auto space-y-5 pt-10"
            >
              <ul className="label space-y-1.5 text-fg-2">
                {hero.facts.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <a href={`mailto:${site.email}`} className="block text-lg text-fg">
                {site.email}
              </a>
              <ul className="label flex flex-wrap gap-x-5 gap-y-3 text-fg-2">
                {site.social.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="py-1 hover:text-fg">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
