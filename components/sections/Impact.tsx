import { stats } from "@/lib/content";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal, SectionLabel } from "@/components/ui/Reveal";

export function Impact() {
  return (
    <section id="impact" aria-labelledby="impact-title" className="px-gutter py-[clamp(5rem,12vw,10rem)]">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionLabel index="01">Impact</SectionLabel>
        <h2 id="impact-title" className="label max-w-xs text-right text-fg-2">
          Two decades of work, measured
        </h2>
      </div>

      <dl className="mt-12 grid grid-cols-2 border-t border-line lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal
            key={s.label}
            delay={i * 0.08}
            className={`flex flex-col justify-between gap-10 border-b border-line py-8 pr-4 lg:border-b-0 lg:py-12 ${
              i % 2 === 1 ? "border-l pl-4 sm:pl-8 lg:pl-8" : "lg:pl-8"
            } ${i > 0 ? "lg:border-l" : "lg:pl-0"}`}
          >
            <dt className="order-2">
              <span className="label block text-fg">{s.label}</span>
              <span className="mt-2 block text-[0.8125rem] leading-snug text-fg-2">{s.note}</span>
            </dt>
            <dd className="order-1 font-grotesk text-[clamp(2.125rem,10vw,4.5rem)] font-normal lg:text-[clamp(3rem,5vw,5.5rem)] leading-none tracking-[-0.04em]">
              <CountUp value={s.value} suffix={s.suffix} />
            </dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
