import Image from "next/image";
import { insights, insightTopics } from "@/lib/content";
import { Reveal, SectionLabel, SplitHeading } from "@/components/ui/Reveal";

const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export function Insights() {
  return (
    <section id="insights" aria-labelledby="insights-title" className="px-gutter py-[clamp(5rem,12vw,10rem)]">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <div>
          <SectionLabel index="06">Thoughts & insights</SectionLabel>
          <div id="insights-title">
            <SplitHeading lines={["Commentary on media,", "leadership and growth."]} accent={[1]} className="mt-8 max-w-5xl text-[clamp(2.5rem,6vw,6rem)]" />
          </div>
        </div>
        <a href="https://iamnisha.in/editorial-insights" className="label group inline-flex items-center gap-3 text-fg-2 hover:text-fg">
          All editorials
          <span aria-hidden className="transition-transform duration-500 ease-cine group-hover:translate-x-1">→</span>
        </a>
      </div>

      <ul className="label mt-10 flex flex-wrap gap-2 text-fg-2" aria-label="Topics">
        {insightTopics.map((t) => (
          <li key={t} className="border border-line px-3 py-2">
            {t}
          </li>
        ))}
      </ul>

      <div className="mt-14 grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-[4vw]">
        {insights.map((a, i) => (
          <Reveal key={a.href} delay={i * 0.1}>
            <article className="group relative">
              <div className={`relative overflow-hidden border border-line bg-card ${i === 0 ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
                <Image
                  src={a.image}
                  alt=""
                  fill
                  sizes={i === 0 ? "(min-width: 1024px) 55vw, 100vw" : "(min-width: 1024px) 40vw, 100vw"}
                  className="object-cover transition-transform duration-[1.4s] ease-cine group-hover:scale-105"
                />
              </div>
              <p className="label mt-6 flex flex-wrap gap-x-3 text-fg-2">
                <span className="text-accent-2">{a.category}</span>
                <time dateTime={a.date}>{formatDate(a.date)}</time>
              </p>
              <h3 className={`display mt-4 leading-[1.05] ${i === 0 ? "text-[clamp(2rem,3.4vw,3.25rem)]" : "text-[clamp(1.75rem,2.4vw,2.375rem)]"}`}>
                <a href={a.href} className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-700 ease-cine after:absolute after:inset-0 group-hover:bg-[length:100%_1px]">
                  {a.title}
                </a>
              </h3>
              <p className="mt-4 max-w-xl text-[0.9375rem] leading-relaxed text-fg-2">{a.excerpt}</p>
              <p className="label mt-6 text-fg">Read the article →</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
