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
  /** Card call to action; defaults to "Explore project". */
  cta?: string;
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
    description: "Building stronger businesses through strategy, media and digital execution.",
    href: "https://iamnisha.in/work/strategic-business-advisory",
    cta: "Explore business advisory",
    image: `${CLOUD}/v1792665531/nisha-krishnan/work/covers/q0ogr1hmzv8xz6ywapzm.png`,
  },
];

/* ------------------------------------------------------------------ */
/* Homepage sections — all copy and figures from iamnisha.in            */
/* ------------------------------------------------------------------ */

export const photos = {
  /** Reporting with a channeliam microphone. */
  reporter: {
    src: `${CLOUD}/v1791970705/nisha-krishnan/profile/fcj6o7sdezvfpjd7x8o8.jpg`,
    alt: "Nisha Krishnan reporting with a channeliam microphone",
  },
  /** The portrait the live site pairs with her leadership quote. */
  portraitQuote: {
    src: `${CLOUD}/c_crop,x_304,y_52,w_1512,h_1134/v1791972550/nisha-krishnan/profile/rhiyk3awqbvnjitveifd.png`,
    alt: "Portrait of Nisha Krishnan",
  },
  /** Studio portrait on a purple backdrop (labelled "Kochi skyline" on the live site, which it is not). */
  studio: {
    src: `${CLOUD}/v1791970733/nisha-krishnan/profile/a944vghzyi0ifkfzwzez.png`,
    alt: "Nisha Krishnan, studio portrait",
  },
};

export const manifesto = ["I don’t just tell stories.", "I build what comes next."];

export const stats = [
  { value: 24, suffix: "+", label: "Years in media", note: "Professional experience since 2002" },
  { value: 15000, suffix: "+", label: "Business stories", note: "Published by channeliam.com" },
  { value: 10, suffix: "", label: "Years of channeliam", note: "Entrepreneurial journey since 2016" },
  { value: 12, suffix: "", label: "Awards & honours", note: "Journalism awards and international recognition" },
];

export type Chapter = { index: string; title: string; years: string; text: string; image: { src: string; alt: string } };

/** The journey in five chapters — condensed from the biography and timeline on iamnisha.in. */
export const chapters: Chapter[] = [
  {
    index: "01",
    title: "The Journalist",
    years: "2002 — 2011",
    text: "Began a career in journalism in 2002, and between 2008 and 2011 was recognised for excellence in journalism.",
    image: photos.reporter,
  },
  {
    index: "02",
    title: "The Media Entrepreneur",
    years: "2016",
    text: "Founded channeliam.com, a digital media platform championing entrepreneurship, innovation and constructive journalism — 15,000+ business stories in its first decade.",
    image: { src: ventures[0].image, alt: "channeliam.com" },
  },
  {
    index: "03",
    title: "The Founder",
    years: "2018 — 2019",
    text: "Launched I Am An Entrepreneur and I AM Startup Studio, building multidisciplinary teams and platforms that connect entrepreneurs, investors, businesses, policymakers and institutions.",
    image: { src: ventures[2].image, alt: "I AM Startup Studio" },
  },
  {
    index: "04",
    title: "The Ecosystem Builder",
    years: "2019 — 2021",
    text: "Selected for the U.S. International Visitor Leadership Program and represented India at TIES, Kazakhstan. A U.S. Department of State grant powered She Power, addressing challenges faced by women after COVID.",
    image: { src: ventures[1].image, alt: "She Power" },
  },
  {
    index: "05",
    title: "The Strategic Leader",
    years: "2023 — 2026",
    text: "A UAE Golden Visa recipient pioneering AI-powered journalism — and in 2026, launching Channeliam Strategic Business Advisory to help enterprises scale with execution-focused support.",
    image: photos.studio,
  },
];

export const ventureLogos: Record<string, string> = {
  "01": `${CLOUD}/v1791953619/nisha-krishnan/logos/wkeixi5gzufq20kiupdj.webp`,
  "02": `${CLOUD}/v1791953700/nisha-krishnan/logos/x0laadyfyhnkgotxh0ax.webp`,
  "03": `${CLOUD}/v1791957858/nisha-krishnan/logos/w77dd59mnjyartcclct5.png`,
  "04": `${CLOUD}/v1791957846/nisha-krishnan/logos/snfyyjfiacscjlvwhw1g.png`,
};

export const timeline = [
  { year: "2002", title: "The beginning of a journalism career" },
  { year: "2008–11", title: "Recognition for excellence in journalism" },
  { year: "2016", title: "Founded channeliam.com" },
  { year: "2018", title: "Launched I Am An Entrepreneur" },
  { year: "2019", title: "Selected for the U.S. International Visitor Leadership Program" },
  { year: "2019", title: "Represented India at TIES, Kazakhstan" },
  { year: "2019", title: "Launched I AM Startup Studio" },
  { year: "2020–21", title: "She Power & U.S. State Department grant" },
  { year: "2023", title: "International recognition & UAE Golden Visa" },
  { year: "2023–25", title: "Pioneering AI-powered journalism" },
  { year: "2026", title: "Celebrating 10 years of channeliam.com" },
  { year: "2026", title: "Launching Channeliam Strategic Business Advisory" },
];

/** Verified recognitions (the live site lists no individual award names). */
export const recognitions = [
  { year: "2008–11", title: "Recognition for excellence in journalism" },
  { year: "2019", title: "U.S. International Visitor Leadership Program (IVLP)" },
  { year: "2019", title: "Thematic International Exchange Seminar (TIES), Kazakhstan" },
  { year: "2020–21", title: "U.S. Department of State grant — She Power" },
  { year: "2023", title: "UAE Golden Visa" },
];

export const pressLogos = [
  { name: "The New Indian Express", src: `${CLOUD}/v1792563614/nisha-krishnan/logos/cpzgdcyvqzj9n5ymnokd.png` },
  { name: "Malayala Manorama", src: `${CLOUD}/v1792563746/nisha-krishnan/logos/gmazqk1np41eogcnbdf0.png` },
  { name: "Reporter TV", src: `${CLOUD}/v1792563800/nisha-krishnan/logos/lo54rokvemddtgh3eirn.png` },
  { name: "Mathrubhumi", src: `${CLOUD}/v1792563869/nisha-krishnan/logos/wgmddhe87l5oc7mmcalb.png` },
  { name: "YourStory", src: `${CLOUD}/v1792563921/nisha-krishnan/logos/fqfohroid8k7t77updz7.png` },
  { name: "CNBC-TV18", src: `${CLOUD}/v1792563961/nisha-krishnan/logos/vu7rpgaw2ey37sgrqxks.png` },
  { name: "Gulf Times", src: `${CLOUD}/v1792567425/nisha-krishnan/logos/zs2zjdqvlj4g8ctqbue4.jpg` },
  { name: "Global TV", src: `${CLOUD}/v1792564377/nisha-krishnan/logos/v56pdynokawcu4wcx83l.png` },
  { name: "Manorama Online", src: `${CLOUD}/v1792653056/nisha-krishnan/logos/rtaiptpgzausylxnsfie.png` },
];

/** Coverage linked from iamnisha.in. Headlines follow each article's own title. */
export const coverage = [
  { outlet: "CNBC-TV18", year: "", title: "AI makes history: minister interviewed by an AI presenter for the first time", href: "https://www.cnbctv18.com/technology/ai-makes-history-minister-interviewed-by-ai-presenter-for-the-first-time-17350861.htm" },
  { outlet: "YourStory", year: "2023", title: "AI interview with Kerala minister P.A. Muhammad Riyas", href: "https://yourstory.com/2023/07/ai-interview-kerala-minister-pa-muhammad-riyas" },
  { outlet: "Gulf Times", year: "", title: "Indian journalist Nisha Krishnan gets U.S. State Department grant for women tech initiatives", href: "https://www.gulf-times.com/story/678963/indian-journalist-nisha-krishnan-gets-us-state-department-grant-for-women-tech-initiatives" },
  { outlet: "The New Indian Express", year: "2020", title: "Kochi-based journalist gets U.S. grant", href: "https://www.newindianexpress.com/cities/kochi/2020/Nov/22/kochi-based-journalist-gets-us-grant-2226442.html" },
  { outlet: "Onmanorama", year: "2019", title: "Keralite woman entrepreneur learned much from U.S. peers", href: "https://www.onmanorama.com/lifestyle/women/2019/06/15/keralite-woman-entrepreneur-learned-much-us-peers.html" },
  { outlet: "Manorama Online", year: "2019", title: "Interview with Nisha Krishnan", href: "https://www.manoramaonline.com/women/interviews/2019/06/07/interview-with-nisha-krishnan.html" },
  { outlet: "Global TV", year: "", title: "Profile: Nisha Krishnan", href: "https://globaltv.in/nisha/" },
];

export const video = {
  title: "Channeliam Strategic Business Advisory",
  id: "LPrjfb3yZOc",
  href: "https://www.youtube.com/watch?v=LPrjfb3yZOc",
};

export const insights = [
  {
    category: "Business Strategy & Leadership",
    date: "2026-10-19",
    title: "Beyond the Daily Grind: How an Acting CXO and Strategic Advisory Can Unlock Your ₹1000 Cr & IPO Dreams",
    excerpt: "How an Acting CXO and strategic advisory can help businesses scale, strengthen leadership, achieve ₹1000 Cr growth ambitions and prepare for an IPO.",
    href: "https://iamnisha.in/insights/beyond-the-daily-grind-how-an-acting-cxo-and-strategic-advisory-can-unlock-your",
    image: `${CLOUD}/c_crop,x_0,y_86,w_1890,h_794/v1792407513/nisha-krishnan/insights/kapsboaqysdmazttyumi.png`,
  },
  {
    category: "Storytelling & Growth",
    date: "2026-10-14",
    title: "The Art of Storytelling: How Beautifully Crafted Stories Fuel Business Growth",
    excerpt: "How business storytelling builds trust, creates emotional connections, strengthens brand identity and drives growth.",
    href: "https://iamnisha.in/insights/the-art-of-storytelling",
    image: `${CLOUD}/c_crop,x_0,y_11,w_1890,h_850/v1792143344/nisha-krishnan/insights/ncr2sm4jblclnixmg6eq.png`,
  },
];

export const insightTopics = ["Entrepreneurship", "Leadership", "Business growth", "Journalism", "Women in business", "Technology & AI"];

export const quote = {
  text: "I don’t believe in leadership that merely inspires ideas. I believe in leadership that empowers people, drives execution, and creates lasting impact.",
  motto: "Lead with purpose. Inspire with conviction. Deliver with action.",
};

export const speaking = [
  "Keynote speaking",
  "Entrepreneurship conferences",
  "Leadership forums",
  "Institutional partnerships",
  "Startup ecosystem initiatives",
  "Strategic business collaborations",
];

export const locations = ["India", "UAE"];
