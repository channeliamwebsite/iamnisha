import type { Metadata, Viewport } from "next";
import { instrumentSerif, inter, jetbrainsMono, spaceGrotesk } from "./fonts";
import { site } from "@/lib/content";
import { Providers } from "@/components/Providers";
import "./globals.css";

/** Hidden from search engines until launch: set SITE_INDEXABLE=true on the approved production deployment. */
const isIndexable = process.env.SITE_INDEXABLE === "true";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: "%s · Nisha Krishnan" },
  description: site.description,
  openGraph: { title: site.title, description: site.description, type: "website", url: site.url },
  robots: isIndexable ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#08090b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
