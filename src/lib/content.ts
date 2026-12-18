/**
 * Central content source for the portfolio.
 * Edit the values below to personalize the site — no component changes needed.
 */

export const site = {
  name: "Matthew Rudas",
  role: "Senior Product Designer",
  company: "NOVA",
  email: "hello@matthewrudas.design",
  resumeUrl:
    "https://drive.google.com/file/d/1xIkWlLrRPFxq3FYTQofKqzVfF_rAcdPT/view?usp=sharing",
  /** Avatar GIF used in the top nav (home link). */
  avatar: "/avatar.gif",
  /** Portrait on the About letter card. */
  aboutPortrait: "/about-portrait.png",
} as const;

export const nav = [
  { label: "About", href: "/about" },
  {
    label: "Resume",
    href: "https://drive.google.com/file/d/1xIkWlLrRPFxq3FYTQofKqzVfF_rAcdPT/view?usp=sharing",
  },
] as const;

/** Social links shown at the bottom of the home left column. */
export const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mattrudas",
    icon: "/social/linkedin.png",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/rudyroot/",
    icon: "/social/instagram.png",
  },
  {
    label: "Spotify",
    href: "https://open.spotify.com/artist/2L4Mh7U1DsU88Fmw45cDo7?si=mMO97YLRSKuhw8uTBo-0Cg",
    icon: "/social/spotify.png",
  },
  {
    label: "GitHub",
    href: "https://github.com/mattrudas",
    icon: "/social/github.png",
  },
] as const;

/**
 * About page letter. Paragraphs support `**bold**` and `[label](url)`.
 */
export const about = {
  role: "is in Los Angeles",
  date: "July 13 2026",
  signOff: "Matthew",
  /** Photo strip under the letter card. */
  photos: [
    "/about/strip-1.png",
    "/about/strip-2.png",
    "/about/strip-3.png",
    "/about/strip-4.png",
  ],
  paragraphs: [
    "Hello,",
    "Thank you for taking the time to checkout my portfolio and for deciding to click the about page, I really do appreciate it. Here's a few things about me:",
    "Professionally, I have spent much of my early career figuring out how to make new things. Since I can remember I think this has been something I loved to do and knew I would do, regardless of how that would come to be. I love seeing a process through to its end. I love the idea of creation and knowing that something I have put into the world did not once exist. I think that this passion is the only way you can operate in an early stage startup and maintain any desire to keep executing.",
    "I was, as many seemingly are, a convert to product design because it gave me the excitement and anticipation that I could create something from nothing. I had enrolled in UCLA Law as a KJD (Kindergarten-to-Juris Doctor) and quickly realized I needed time to understand what it meant to be an adult. Bright eyed and unready for a law school classroom still dealing with COVID, I was happy to take a leave of absence and planned on returning the coming fall.",
    "In my time off, I wanted to upskill and decided to lean on my talented friends from undergrad and a newly created UX Design Course from Google to see what I could do with design. Somehow, after completing the course, I had 3 projects I had brought to life and landed a placement with Upperstudy, working as a product designer with early stage start ups.",
    "Naturally, I expected things to eventually fall through, as most startups do. I had anticipated a trial run in tech, a return to school, and then a placement into Los Angeles big law. Against the odds, the startup I was helping build continued (and continues) to find success. I became so enthralled with the continuous process of creation, iteration, and growth that I knew I was officially a product design convert.",
    "I am immensely grateful that design found me and gave me reason to stay. As a designer I feel empowered in everything I see around me. I feel as though I have found a secret club where things are more beautiful, doorways make more sense, function is essential, and my closest peers appreciate the aesthetics that make life interesting.",
    "Outside of design I love a lot of things, mainly: music, guitar, cats, sports, world events, writing, reading, yoga, movies and nature. I find the most pleasure in days that I have seen friends and enjoyed the sun. There's few things that provide me satisfaction more than being outside, using my body, and fighting exhaustion on a drive home.",
    "I love people, talking to them, and trying to understand them. Thank you for taking the time to visit my site and please reach out for discussion topics that sound interesting to you.",
  ],
} as const;

/**
 * The intro block. The heading name is rendered in the accent color.
 * `headingRest` supports `[label](url)` too (NOVA gets its hover card).
 * Paragraphs support `**bold**` and `[label](url)` link syntax inline.
 * Labels matching `hoverCards` keys get a preview card on hover.
 */
export const intro = {
  headingLead: "Hi! I'm ",
  /** Rendered in the accent (green) color. */
  headingName: "Matthew Rudas,",
  headingRest: " currently designing for creatives at [NOVA](https://itsnova.com/).",
  paragraphs: [
    "I took a leave of absence at [UCLA Law School](https://law.ucla.edu/) 6 years ago and started an apprenticeship with an agency that helps early-stage designers and startups called [Upperstudy](https://upperstudy.com/).",
    "I was paired with a team of 3 cofounders to lead design for a company called [Checkmate](https://joincheckmate.com/). We grew to over 2 million users, reached hundreds of thousands of people a day, built a team of 30, and touched hundreds of millions in GMV for leading brands.",
    "I'm currently working with a small team at [NOVA](https://itsnova.com/), where we're building a network that connects creative talent with top jobs in the industry. The platform has connected creatives with over $100M in projects and aspires to build a better place for all professionals doing project-based work.",
    "I am always learning quickly, failing often, and continuing to build net new things every single day. I love the challenge of starting from scratch and seeing products transform.",
  ],
} as const;

export type HoverCard = {
  image: string;
  caption: string;
  badge: string;
  /** How the top image should be cropped. */
  imageFit?: "cover" | "contain";
  /** Optional live website embed shown instead of (or over) the static image. */
  embedUrl?: string;
};

/** Hover preview cards for key terms in the intro. */
export const hoverCards: Record<string, HoverCard> = {
  "UCLA Law School": {
    image: "/hover/ucla-photo.png",
    caption:
      "Photo of me on the first day of law school, most likely heading into contracts.",
    badge: "/hover/ucla-seal.png",
  },
  Upperstudy: {
    image: "/hover/upperstudy-photo.png",
    caption:
      "Where I started my design career, building 0 to 1 at early stage startups.",
    badge: "/hover/upperstudy-dot.svg",
    imageFit: "cover",
    embedUrl: "https://upperstudy.com/",
  },
  Checkmate: {
    // Static screenshot: joincheckmate.com blocks iframe embeds, so the live preview can't load.
    image: "/hover/checkmate-site.jpg",
    caption:
      "Going #1 in the app store twice, raising 3 rounds of funding, and building a design team.",
    badge: "/hover/checkmate-logo.svg",
    imageFit: "cover",
  },
  NOVA: {
    image: "/hover/nova-photo.png",
    caption:
      "Where I design how brands and creatives find, hire, and work with each other.",
    badge: "/hover/nova-logo.svg",
    imageFit: "cover",
    embedUrl: "https://itsnova.com/",
  },
};

export const companies = ["NOVA", "Checkmate", "Whatshouldwewatch"] as const;
export type Company = (typeof companies)[number];

export type Project = {
  slug: string;
  /** Which pill (NOVA / Checkmate / Whatshouldwewatch) this project is listed under. */
  company: Company;
  title: string;
  tags: string;
  period: string;
  description: string;
  /** Exported mockup image placed in /public/work. */
  image: string;
  /** Optional link to a live, clickable prototype ("Try it out"). */
  tryUrl?: string;
  /** Link "Try it out" straight to the live site in a new tab instead of opening the modal. */
  tryExternal?: boolean;
  /** Custom text for the "Try it out" button. */
  tryLabel?: string;
  /** Open the prototype in a phone-sized modal instead of the full-screen one. */
  tryMobile?: boolean;
  /** Versions of the prototype shown as a toggle in the modal (first one opens by default). */
  tryOptions?: { label: string; url: string }[];
  /** Optional embeddable video ("See how it works"), e.g. an Instagram /embed URL. */
  videoUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "nova-career",
    company: "NOVA",
    title: "NOVA Platform Redesign",
    tags: "product design, iOS, web, interactive prototyping, claude code",
    period: "2026 - Present",
    description:
      "Migrating NOVA to a new design system while redesigning collaborative projects, unified profiles, and the Career hub where creatives track their credits, clients, and collaborators.",
    image: "/work/nova-career.png",
    // Coded prototype: Career page (You hub)
    tryUrl: "https://novaproto.vercel.app/",
    // Instagram post DfYFQXqAbz-, 2nd carousel item (embed version so it plays in the modal)
    videoUrl: "https://www.instagram.com/p/DfYFQXqAbz-/embed/?img_index=2",
  },
  {
    slug: "nova-post-a-job",
    company: "NOVA",
    title: "NOVA Post a Job",
    tags: "product design, iOS, web, interactive prototyping, claude code",
    period: "2026 - Present",
    description:
      "Rebuilding how brands hire creatives on NOVA: one page to set the location, dates and every role with its own rate, then review, pick how to post, and publish several listings at once across iOS and web.",
    image: "/work/nova-post-a-job.png",
    tryUrl: "https://novaproto-five.vercel.app/post-job-mobile.html",
    tryOptions: [
      { label: "Mobile", url: "https://novaproto-five.vercel.app/post-job-mobile.html" },
      { label: "Web", url: "https://novaproto-five.vercel.app/post-job.html#form" },
    ],
  },
  {
    slug: "nova-profile",
    company: "NOVA",
    title: "NOVA Profile",
    tags: "product design, iOS, web, design systems, interactive prototyping, claude code",
    period: "2026 - Present",
    description:
      "Redesigning profiles into one unified experience for clients and creatives across iOS and web, built to show credentials and feel credible at a glance.",
    image: "/work/nova-profile.png",
    // Coded prototype: Profile subpage
    tryUrl: "https://novaproto.vercel.app/profile.html",
  },
  {
    slug: "nova-collaborative-projects",
    company: "NOVA",
    title: "Collaborative Projects / Shared Network",
    tags: "product design, interactive prototyping, claude code",
    period: "2026 - Present",
    description:
      "Designing how creatives and brands build, credit, and share projects together.",
    image: "/work/nova-collaborative-projects.png",
    tryUrl: "https://novaproto.vercel.app/add-to-profile.html",
    tryMobile: true,
  },
  {
    slug: "app",
    company: "Checkmate",
    title: "Checkmate App",
    tags: "product design, brand design, user research",
    period: "2022 - 2026",
    description:
      "0 → 2M+ downloads from my initial wireframes to the full mobile experience. Through many transformations the app came to center on accruing rewards, referrals, discounts, wish listing and order tracking, and reached 4.7/5 stars in the App Store.",
    image: "/work/checkmate-app.png",
  },
  {
    slug: "extension",
    company: "Checkmate",
    title: "Checkmate Extension",
    tags: "product design, brand design, user research",
    period: "2022 - 2026",
    description:
      "Our hero product with 250k+ MAUs and millions saved. The extension covers a consumer’s e-commerce journey serving as a cohesive experience for discounts, wish listing, and personalized discount offers at partner sites.",
    image: "/work/checkmate-extension.png",
  },
  {
    slug: "lifecycle",
    company: "Checkmate",
    title: "Checkmate Lifecycle",
    tags: "referral loops, marketing outreach, user nurturing",
    period: "2022 - 2026",
    description:
      "Designed end-to-end user lifecycle flow for outreach across multiple surfaces. Created flows to power growth between our B2B product into our consumer ecosystem.",
    image: "/work/checkmate-lifecycle.png",
  },
  {
    slug: "brands",
    company: "Checkmate",
    title: "Checkmate for Brands",
    tags: "brand onboarding, dashboard design, market research, user research, landing pages, vibe coding",
    period: "2022 - 2026",
    description:
      "Our partner product allows Shopify brands to work with our ID Network to retarget users from their site they would not have recognized. They can reach consumers on our channels or their own, leveraging our robust understanding of anonymous site visitors.",
    image: "/work/checkmate-for-brands.png",
  },
  {
    slug: "brand",
    company: "Checkmate",
    title: "Checkmate Brand",
    tags: "brand design, graphic design, design systems, deck design",
    period: "2022 - 2026",
    description:
      "Evolved a robust design system across two separate products. Created consistent style guidelines to be used across all product design, brand design, and sales collateral. Designed decks used to raise from Google Ventures, Manits, and more.",
    image: "/work/checkmate-brand.png",
  },
  {
    slug: "web",
    company: "Checkmate",
    title: "Checkmate Web",
    tags: "web design, chrome extension, marketing sites, SEO",
    period: "2022 - 2026",
    description:
      "Designed a web app and Chrome extension to mirror the hero mobile experience. Maintained and published changes to web surfaces ranging from marketing sites to SEO pages.",
    image: "/work/checkmate-web.png",
  },
  {
    slug: "whatshouldwewatch",
    company: "Whatshouldwewatch",
    title: "Whatshouldwewatch.tv",
    tags: "personal project, product design, brand design, web, claude code",
    period: "2026 - Present",
    description:
      "A site I built from scratch and maintain to keep learning SEO, APIs, databases and building with AI. It pulls every streaming service into one place, so I always know where to find my favorite movies and live sports.",
    image: "/work/whatshouldwewatch-web-mobile.png",
    tryUrl: "https://www.whatshouldwewatch.tv/",
    tryExternal: true,
    tryLabel: "Visit whatshouldwewatch",
  },
];
