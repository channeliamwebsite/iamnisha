"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { photos, site } from "@/lib/content";
import { easeExpo } from "@/lib/motion";
import { Reveal, SplitHeading } from "@/components/ui/Reveal";

export function Speaking() {
  const reduce = useReducedMotion();

  return (
    <section id="speaking" aria-labelledby="speaking-title" className="px-gutter py-[clamp(4rem,8vw,7rem)]">
      <div className="grid items-center gap-[clamp(2.5rem,5vw,4rem)] border-t border-line pt-[clamp(2.5rem,5vw,4rem)] lg:grid-cols-2 lg:gap-[6vw]">
        <motion.div
          initial={reduce ? false : { clipPath: "inset(0 0 100% 0)" }}
          whileInView={{ clipPath: "inset(0 0 0% 0)" }}
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
          transition={{ duration: 1.4, ease: easeExpo }}
          className="relative aspect-[4/5] overflow-hidden bg-card"
        >
          <Image
            src={photos.portraitQuote.src}
            alt={photos.portraitQuote.alt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[50%_25%]"
          />
        </motion.div>

        <div>
          <div id="speaking-title">
            <SplitHeading lines={["Bring the story", "to your stage."]} className="text-[clamp(2.5rem,5vw,5rem)]" />
          </div>
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-md text-[1.0625rem] leading-relaxed text-fg-2">
              Bringing leadership, entrepreneurship and media perspectives to meaningful conversations.
            </p>
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent("Speaking invitation")}`}
              className="group relative mt-10 inline-flex h-14 w-fit items-center gap-4 overflow-hidden rounded-full border border-line pl-1.5 pr-7"
            >
              <span aria-hidden className="absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-700 ease-cine group-hover:scale-x-100" />
              <span className="relative grid size-11 place-items-center rounded-full bg-fg text-ink transition-transform duration-700 ease-cine group-hover:-rotate-45">
                <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M2 8h11M9 4l4 4-4 4" />
                </svg>
              </span>
              <span className="label relative">Invite Nisha to speak</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
