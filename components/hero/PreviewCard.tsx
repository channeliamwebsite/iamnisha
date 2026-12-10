import Image from "next/image";
import type { Venture } from "@/lib/content";

/**
 * A venture shown as a miniature website: browser chrome, the venture's real cover image
 * and its name. Used by the floating desktop previews and the mobile rail.
 */
export function PreviewCard({ venture, sizes, active }: { venture: Venture; sizes: string; active?: boolean }) {
  return (
    <div
      className={`overflow-hidden rounded-[5px] border bg-card shadow-[0_40px_80px_-24px_rgb(0_0_0/0.9)] transition-colors duration-500 ${
        active ? "border-accent-2/50" : "border-line"
      }`}
    >
      <div className="flex h-5 items-center gap-1 border-b border-line bg-ink-2 px-2">
        <span className="size-1 rounded-full bg-fg/25" />
        <span className="size-1 rounded-full bg-fg/25" />
        <span className="size-1 rounded-full bg-fg/25" />
        <span className="ml-2 truncate text-[0.5rem] tracking-[0.06em] text-fg-2">{venture.domain}</span>
      </div>
      <div className="relative aspect-[16/9]">
        <Image
          src={venture.image}
          alt=""
          fill
          sizes={sizes}
          className={`object-cover transition-transform duration-[1.2s] ease-cine ${active ? "scale-105" : ""}`}
        />
        <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
        <span className="label absolute right-2 top-2 text-[0.5625rem] text-fg/70">{venture.index}</span>
        <span className="absolute bottom-2 left-2.5 right-2 text-[0.875rem] font-semibold leading-tight tracking-[-0.02em] text-fg">
          {venture.title}
        </span>
      </div>
    </div>
  );
}
