import { Instrument_Serif, Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";

/** Editorial display serif — oversized headings. */
export const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

/** Body copy. */
export const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

/** Numbers and statistics. */
export const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-space",
  display: "swap",
  preload: false, // statistics only, below the fold
});

/** Small labels. */
export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-jetbrains",
  display: "swap",
});
