import { locations, site } from "@/lib/content";
import { Reveal, SplitHeading } from "@/components/ui/Reveal";

export function Contact() {
  return (
    <footer id="contact" className="relative overflow-hidden border-t border-line">
      <div aria-hidden className="pointer-events-none absolute bottom-[-40%] left-1/2 aspect-square w-[min(140vw,80rem)] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(65_105_225/0.22),rgb(65_105_225/0.05)_60%,transparent)]" />

      <div className="px-gutter relative flex min-h-svh flex-col justify-between pb-10 pt-[clamp(4.5rem,9vw,7.5rem)]">
        <div>
          <p className="label text-fg-2">
            <span className="text-accent-2">08</span> — Contact
          </p>
          <SplitHeading
            as="h2"
            lines={["Let’s build", "something that", "matters."]}
            accent={[2]}
            className="mt-8 text-[clamp(2.75rem,8.5vw,8.75rem)] leading-[0.94]"
          />
          <Reveal delay={0.3}>
            <p className="mt-10 max-w-sm text-[1.0625rem] leading-relaxed text-fg-2">Every meaningful journey begins with a conversation.</p>
            <a
              href={`mailto:${site.email}`}
              className="group relative mt-10 inline-flex h-16 items-center gap-5 overflow-hidden rounded-full bg-fg pl-2 pr-8 text-ink"
            >
              <span aria-hidden className="absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-700 ease-cine group-hover:scale-x-100" />
              <span className="relative grid size-12 place-items-center rounded-full bg-ink text-fg transition-transform duration-700 ease-cine group-hover:-rotate-45">
                <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M2 8h11M9 4l4 4-4 4" />
                </svg>
              </span>
              <span className="label relative transition-colors duration-500 group-hover:text-fg">Connect with Nisha</span>
            </a>
          </Reveal>
        </div>

        <div className="mt-20">
          <div className="grid gap-10 border-t border-line pt-10 sm:grid-cols-3">
            <div>
              <p className="label text-fg-2">Write</p>
              <a href={`mailto:${site.email}`} className="mt-3 block text-lg hover:text-accent-2">
                {site.email}
              </a>
            </div>
            <div>
              <p className="label text-fg-2">Based in</p>
              <p className="mt-3 text-lg">{locations.join(" · ")}</p>
            </div>
            <div>
              <p className="label text-fg-2">Follow</p>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-lg">
                {site.social.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-accent-2">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="label mt-12 flex flex-wrap items-center justify-between gap-4 text-fg-2">
            <p>© 2026 Nisha Krishnan. All rights reserved.</p>
            <ul className="flex gap-6">
              <li><a href="https://iamnisha.in/privacy" className="hover:text-fg">Privacy</a></li>
              <li><a href="https://iamnisha.in/terms" className="hover:text-fg">Terms</a></li>
              <li><a href="#top" className="hover:text-fg">Back to top ↑</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
