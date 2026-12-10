import Image from "next/image";
import { coverage, pressLogos, recognitions, video } from "@/lib/content";
import { monoLogo } from "@/lib/cloudinary";
import { Reveal, SectionLabel, SplitHeading } from "@/components/ui/Reveal";

export function Media() {
  const logos = [...pressLogos, ...pressLogos]; // doubled for a seamless loop

  return (
    <section id="media" aria-labelledby="media-title" className="py-[clamp(4rem,8vw,7rem)]">
      <div className="px-gutter">
        <SectionLabel index="05">Media & recognition</SectionLabel>
        <div id="media-title">
          <SplitHeading lines={["Stories that spark", "conversations."]} accent={[1]} className="mt-8 max-w-5xl text-[clamp(2.25rem,5.6vw,5.75rem)]" />
        </div>
      </div>

      {/* Featured-in marquee */}
      <div className="group relative mt-[clamp(2rem,4vw,3.5rem)] overflow-hidden border-y border-line py-8 [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
        <p className="sr-only">Featured in: {pressLogos.map((l) => l.name).join(", ")}</p>
        <ul aria-hidden className="flex w-max animate-[marquee_40s_linear_infinite] items-center gap-16 group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {logos.map((l, i) => (
            <li key={i} className="relative h-10 w-40 shrink-0 opacity-60 transition-opacity duration-300 hover:opacity-100">
              <Image src={monoLogo(l.src)} alt="" fill sizes="160px" className="object-contain" />
            </li>
          ))}
        </ul>
      </div>

      <div className="px-gutter mt-[clamp(2.5rem,5vw,4.5rem)] grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-[5vw]">
        {/* Video preview — opens on YouTube; no player is loaded until the visitor asks for it */}
        <Reveal>
          <a href={video.href} target="_blank" rel="noopener noreferrer" className="group block">
            <div className="relative aspect-video overflow-hidden border border-line bg-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                srcSet={`https://i.ytimg.com/vi/${video.id}/mqdefault.jpg 320w, https://i.ytimg.com/vi/${video.id}/hqdefault.jpg 480w, https://i.ytimg.com/vi/${video.id}/sddefault.jpg 640w, https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg 1280w`}
                sizes="(min-width: 1024px) 50vw, 100vw"
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-[1.4s] ease-cine group-hover:scale-105"
              />
              <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
              <span className="absolute left-1/2 top-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-fg/40 bg-ink/40 backdrop-blur-md transition-[transform,background-color] duration-500 ease-cine group-hover:scale-110 group-hover:bg-accent">
                <svg aria-hidden viewBox="0 0 16 16" className="ml-1 size-5 fill-fg">
                  <path d="M4 2.5v11l9-5.5z" />
                </svg>
              </span>
              <p className="label absolute bottom-5 left-5 text-fg/80">Watch on YouTube ↗</p>
            </div>
            <p className="mt-6 text-2xl font-semibold tracking-[-0.02em]">{video.title}</p>
          </a>

          <div className="mt-16">
            <p className="label text-fg-2">Recognition</p>
            <ul className="mt-6 border-t border-line">
              {recognitions.map((r) => (
                <li key={r.title} className="grid grid-cols-[5.5rem_1fr] gap-4 border-b border-line py-4 text-[0.9375rem]">
                  <span className="tabular-nums text-fg-2">{r.year}</span>
                  <span>{r.title}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Coverage */}
        <div>
          <p className="label text-fg-2">Selected coverage</p>
          <ul className="mt-6 border-t border-line">
            {coverage.map((c, i) => (
              <Reveal as="li" key={c.href} delay={i * 0.04} y={12}>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex items-start justify-between gap-6 overflow-hidden border-b border-line py-6"
                >
                  <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 bg-fg/[0.04] transition-transform duration-500 ease-cine group-hover:scale-y-100" />
                  <span className="relative">
                    <span className="label block text-accent-2">
                      {c.outlet}
                      {c.year && <span className="text-fg-2"> · {c.year}</span>}
                    </span>
                    <span className="mt-2 block text-[1.1875rem] font-medium leading-[1.35] tracking-[-0.015em] transition-transform duration-500 ease-cine group-hover:translate-x-2">
                      {c.title}
                    </span>
                  </span>
                  <span aria-hidden className="relative mt-1 text-fg-2 transition-[transform,color] duration-500 ease-cine group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-fg">
                    ↗
                  </span>
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
