/**
 * Site content. Every fact here is taken from the live site (iamnisha.in) — do not add
 * achievements, awards or figures that are not published there.
 */

const CLOUD = "https://res.cloudinary.com/a6fctgvh/image/upload";

export const site = {
  name: "Nisha Krishnan",
  url: "https://iamnisha.in",
  title: "Nisha Krishnan — Founder & CEO · Journalist · Media Entrepreneur",
  description:
    "Nisha Krishnan is an award-winning journalist, media entrepreneur and founder of channeliam.com, championing entrepreneurship, innovation and business growth.",
  email: "ceo@channeliam.com",
  social: [
    { label: "LinkedIn", href: "https://in.linkedin.com/in/nisha-krishnan-6b8298131" },
    { label: "Instagram", href: "https://www.instagram.com/nichujeevan/" },
    { label: "X", href: "https://x.com/nishakrishnan4" },
    { label: "Facebook", href: "https://www.facebook.com/nish.krish" },
  ],
};

export const nav = [
  { label: "About", href: "/#about" },
  { label: "Ventures", href: "/#ventures" },
  { label: "Journey", href: "/#journey" },
  { label: "Media", href: "/#media" },
  { label: "Contact", href: "/#contact" },
];

export const hero = {
  label: "Introducing",
  name: "Nisha Krishnan",
  lines: ["Journalist.", "Entrepreneur.", "Ecosystem builder."],
  support: "Building stories. Businesses. Opportunities.",
  cta: { label: "Explore my world", href: "#ventures" },
  facts: ["24+ years in media", "India / Global connections"],
  /** Studio portrait on a flat #f7f7f7 backdrop; Cloudinary keys the backdrop out at delivery. */
  portrait: {
    src: `${CLOUD}/e_make_transparent:10,co_rgb:f7f7f7/v1791513509/profile.jpg`,
    width: 1110,
    height: 2000,
    alt: "Nisha Krishnan, founder and CEO of channeliam.com, in a red blazer",
  },
};

export type Venture = {
  index: string;
  title: string;
  domain: string;
  tagline: string;
  description: string;
  href: string;
  image: string;
};

export const ventures: Venture[] = [
  {
    index: "01",
    title: "Channeliam",
    domain: "channeliam.com",
    tagline: "Since 2016",
    description:
      "A digital media platform championing entrepreneurship, innovation and constructive journalism — 15,000+ business stories in its first decade.",
    href: "https://iamnisha.in/work/channeliam",
    image: `${CLOUD}/v1792667035/nisha-krishnan/work/covers/zrraxbgukdkijhydzejb.png`,
  },
  {
    index: "02",
    title: "She Power",
    domain: "shepower.in",
    tagline: "Women's entrepreneurship",
    description:
      "Supporting women's entrepreneurship, leadership and digital empowerment, with U.S. Department of State grant support.",
    href: "https://iamnisha.in/work/she-power",
    image: `${CLOUD}/v1792665459/nisha-krishnan/work/covers/okj3hr9zytsb8etymtz5.png`,
  },
  {
    index: "03",
    title: "I AM Startup Studio",
    domain: "Student innovation",
    tagline: "Since 2019",
    description:
      "Connecting campus innovations with industry and entrepreneurial ecosystems — 45+ colleges and 3,500+ students engaged.",
    href: "https://iamnisha.in/work/i-am-startup-studio",
    image: `${CLOUD}/v1792665519/nisha-krishnan/work/covers/e5bpckhuic0wfjg0y08p.png`,
  },
  {
    index: "04",
    title: "Strategic Business Advisory",
    domain: "Channeliam Advisory",
    tagline: "Launched 2026",
    description:
      "Execution-oriented support to help ambitious enterprises strengthen sales, expand markets and accelerate digital transformation.",
    href: "https://iamnisha.in/work/strategic-business-advisory",
    image: `${CLOUD}/v1792665531/nisha-krishnan/work/covers/q0ogr1hmzv8xz6ywapzm.png`,
  },
];
