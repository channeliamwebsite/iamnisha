"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { hero, nav, site } from "@/lib/content";
import { ease, intro } from "@/lib/motion";

export function SiteNav() {
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const enter = (i: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: -14 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: intro.nav + i * 0.06, duration: 0.9, ease },
        };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-500 ${
          scrolled && !open ? "border-b border-line bg-ink/70 backdrop-blur-xl" : "border-b border-transparent"
        }`}
      >
        <nav aria-label="Primary" className="px-gutter flex items-start justify-between py-5 lg:py-7">
          <motion.div {...enter(0)}>
            <Link href="/" className="display group relative block text-[1.75rem] leading-none tracking-[-0.01em] sm:text-[2.125rem]">
              Nisha Krishnan<span className="text-accent">.</span>
              <span className="sr-only"> — home</span>
            </Link>
          </motion.div>

          {/* Status line — desktop only, hidden once the page scrolls */}
          <motion.ul
            {...enter(1)}
            className={`label hidden items-center gap-6 pt-2 text-fg-2 transition-opacity duration-500 lg:flex ${scrolled ? "opacity-0" : ""}`}
            aria-label="At a glance"
          >
            <li className="flex items-center gap-2.5">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-2 opacity-60" />
                <span className="relative inline-flex size-1.5 rounded-full bg-accent-2" />
              </span>
              {hero.facts[0]}
            </li>
            <li aria-hidden className="h-3 w-px bg-line" />
            <li>{hero.facts[1]}</li>
          </motion.ul>

          {/* Desktop links: a stacked index, as in an editorial masthead */}
          <ul className="hidden flex-col items-end gap-1.5 md:flex">
            {nav.map((item, i) => (
              <motion.li key={item.href} {...enter(2 + i)}>
                <Link
                  href={item.href}
                  className="label group relative flex items-center gap-2 py-0.5 text-fg/80 transition-colors duration-300 hover:text-fg"
                >
                  <span
                    aria-hidden
                    className="h-px w-0 bg-accent-2 transition-[width] duration-500 ease-cine group-hover:w-5 group-focus-visible:w-5"
                  />
                  {item.label}
                </Link>
              </motion.li>
            ))}
          </ul>

          {/* Mobile menu button */}
          <motion.button
            {...enter(2)}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu"
            className="label relative z-10 -mr-2 flex h-11 items-center gap-3 px-2 md:hidden"
          >
            {open ? "Close" : "Menu"}
            <span aria-hidden className="relative block h-2.5 w-5">
              <span className={`absolute left-0 top-0 h-px w-5 bg-fg transition-transform duration-500 ease-cine ${open ? "translate-y-[5px] rotate-45" : ""}`} />
              <span className={`absolute bottom-0 left-0 h-px w-5 bg-fg transition-transform duration-500 ease-cine ${open ? "-translate-y-[4px] -rotate-45" : ""}`} />
            </span>
          </motion.button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease }}
            className="px-gutter fixed inset-0 z-40 flex flex-col justify-between bg-ink-2 pb-10 pt-28 md:hidden"
          >
            <ul className="flex flex-col">
              {nav.map((item, i) => (
                <li key={item.href} className="overflow-hidden border-b border-line">
                  <motion.div
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.25 + i * 0.06, duration: 0.8, ease }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline justify-between py-4"
                    >
                      <span className="display text-5xl">{item.label}</span>
                      <span className="label text-fg-2">0{i + 1}</span>
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="space-y-4"
            >
              <a href={`mailto:${site.email}`} className="block text-lg text-fg">
                {site.email}
              </a>
              <ul className="label flex flex-wrap gap-x-5 gap-y-2 text-fg-2">
                {site.social.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-fg">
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
