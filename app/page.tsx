import { SiteNav } from "@/components/nav/SiteNav";
import { Hero } from "@/components/hero/Hero";
import { site } from "@/lib/content";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />

        {/* Phase 3 ends here. The remaining homepage sections follow after the hero is reviewed. */}
        <section id="ventures" className="px-gutter border-t border-line py-28">
          <p className="label text-fg-2">Chapter 02 — The ecosystem</p>
          <p className="display mt-6 max-w-3xl text-[clamp(2.25rem,5vw,4.5rem)]">
            Ideas become movements when people come together.
          </p>
          <p className="label mt-16 text-fg-2">
            In production ·{" "}
            <a href={`mailto:${site.email}`} className="text-fg hover:text-accent-2">
              {site.email}
            </a>
          </p>
        </section>
      </main>
    </>
  );
}
