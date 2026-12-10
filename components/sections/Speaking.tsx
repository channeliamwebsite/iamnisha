"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { photos, quote, site, speaking } from "@/lib/content";
import { easeExpo } from "@/lib/motion";
import { Reveal, SectionLabel, SplitHeading } from "@/components/ui/Reveal";

export function Speaking() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-8%", "8%"]);

  return (
    <section id="speaking" aria-labelledby="speaking-title" className="px-gutter py-[clamp(5rem,12vw,10rem)]">
      <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-[5vw]">
        {/* Photograph: mask reveal + parallax */}
        <motion.div
          ref={ref}
          initial={reduce ? false : { clipPath: "inset(0 0 100% 0)" }}
          whileInView={{ clipPath: "inset(0 0 0% 0)" }}
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
          transition={{ duration: 1.4, ease: easeExpo }}
          className="relative aspect-[4/5] overflow-hidden border border-line bg-card lg:aspect-auto lg:min-h-[44rem]"
        >
          <motion.div style={{ y }} className="absolute -inset-y-[10%] inset-x-0">
            <Image src={photos.portraitQuote.src} alt={photos.portraitQuote.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-[50%_25%]" />
          </motion.div>
          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent" />
          <blockquote className="absolute inset-x-0 bottom-0 p-[clamp(1.25rem,3vw,2.5rem)]">
            <p className="display text-[clamp(1.5rem,2.4vw,2.25rem)] leading-[1.15]">&ldquo;{quote.text}&rdquo;</p>
            <footer className="label mt-5 text-accent-2">{quote.motto}</footer>
          </blockquote>
        </motion.div>

        <div className="flex flex-col justify-center">
          <SectionLabel index="07">Speaking & collaborations</SectionLabel>
          <div id="speaking-title">
            <SplitHeading lines={["Bring the story", "to your stage."]} accent={[1]} className="mt-8 text-[clamp(2.75rem,5.5vw,5.75rem)]" />
          </div>
          <p className="display mt-8 max-w-lg text-[clamp(1.5rem,2.2vw,2rem)] leading-[1.2]">
            Bringing ideas, perspectives and possibilities to conversations that shape the future.
          </p>
          <p className="mt-4 max-w-md text-[0.9375rem] leading-relaxed text-fg-2">
            Available for keynote speaking, leadership forums, entrepreneurship conferences, institutional engagements and strategic
            collaborations.
          </p>

          <ol className="mt-10 border-t border-line">
            {speaking.map((s, i) => (
              <Reveal as="li" key={s} delay={i * 0.05} y={10} className="flex items-baseline gap-6 border-b border-line py-4">
                <span className="label text-fg-2">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-lg">{s}</span>
              </Reveal>
            ))}
          </ol>

          <a
            href={`mailto:${site.email}?subject=${encodeURIComponent("Speaking / collaboration enquiry")}`}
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
        </div>
      </div>
    </section>
  );
}
