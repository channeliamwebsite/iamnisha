import type { Metadata, Viewport } from "next";
import { instrumentSerif, inter, jetbrainsMono, spaceGrotesk } from "./fonts";
import { site } from "@/lib/content";
import "./globals.css";

/** Only the production deployment may be indexed; every preview stays out of search engines. */
const isProduction = process.env.VERCEL_ENV === "production";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: "%s · Nisha Krishnan" },
  description: site.description,
  openGraph: { title: site.title, description: site.description, type: "website", url: site.url },
  robots: isProduction ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#08090b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
