export type EditorialImage = {
  src: string;
  fallback: string;
  alt: string;
  credit: string;
};

const unsplash = (id: string, width = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=84`;

export const images = {
  heroSerum: {
    src: unsplash("1608571423902-eed4a5ad8108", 1600),
    fallback: "/images/hero-serum.jpg",
    alt: "An amber glass serum bottle on a pale wooden stand, framed by a soft palm-leaf shadow.",
    credit: "Photo by Elena Mozhvilo on Unsplash",
  },
  ritualHands: {
    src: unsplash("1620916566398-39f1143ab7be", 1400),
    fallback: "/images/ritual-hands.jpg",
    alt: "A person in a white robe holding a blue glass skincare bottle while applying a serum.",
    credit: "Photo by Diana Polekhina on Unsplash",
  },
  ugcHands: {
    src: unsplash("1573575155376-b5010099301b", 1400),
    fallback: "/images/ugc-hands.jpg",
    alt: "A customer holding a glass dropper bottle above an open book in warm afternoon light.",
    credit: "Photo by Cristian Castillo on Unsplash",
  },
  serumLinen: {
    src: unsplash("1617897903246-719242758050", 1400),
    fallback: "/images/serum-linen.jpg",
    alt: "A minimal serum bottle resting on a wooden tray with white linen and eucalyptus.",
    credit: "Photo by Kobby Mendez on Unsplash",
  },
  beautyFlatlay: {
    src: unsplash("1596462502278-27bfdc403348", 1200),
    fallback: "/images/beauty-flatlay.jpg",
    alt: "A soft peach-toned flatlay of makeup brushes, lipstick and a compact.",
    credit: "Photo by Anna Shvets on Unsplash",
  },
  clayMask: {
    src: unsplash("1596755389378-c31d21fd1273", 1400),
    fallback: "/images/clay-mask.jpg",
    alt: "A customer with a white clay face mask holding half an avocado, photographed against a warm brown wall.",
    credit: "Photo by Anna Sullivan on Unsplash",
  },
  beautyPortrait: {
    src: unsplash("1616683693504-3ea7e9ad6fec", 1200),
    fallback: "/images/beauty-portrait.jpg",
    alt: "An editorial beauty portrait with warm light and a bold red lip.",
    credit: "Photo by Alina Chernyshova on Unsplash",
  },
  creamJar: {
    src: unsplash("1601049541289-9b1b7bbbfe19", 1200),
    fallback: "/images/cream-jar.jpg",
    alt: "Hands cradling a small jar of face cream against a warm beige background.",
    credit: "Photo by Curology on Unsplash",
  },
  amberHands: {
    src: unsplash("1515377905703-c4788e51af15", 1400),
    fallback: "/images/amber-hands.jpg",
    alt: "A close-up of hands applying an amber facial oil in low, warm light.",
    credit: "Photo by Chelsea Shapouri on Unsplash",
  },
  spaMask: {
    src: unsplash("1570172619644-dfd03ed5d881", 1400),
    fallback: "/images/spa-mask.jpg",
    alt: "A customer relaxing with a warm clay treatment mask during a facial.",
    credit: "Photo by engin akyurt on Unsplash",
  },
} satisfies Record<string, EditorialImage>;

export const navLinks = [
  { label: "Product", href: "#product" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Review collection", href: "/shopify-review-collection" },
  { label: "Blog", href: "/blog" },
] as const;

/**
 * The single waitlist form. Every "Join waitlist" CTA points here so there is
 * one form and one destination to maintain.
 */
export const waitlistForm = {
  id: "waitlist-form",
  hash: "#waitlist-form",
  path: "/#waitlist-form",
} as const;

export const footerLinks = {
  product: [
    { label: "Shopify review collection", href: "/shopify-review-collection" },
    { label: "WhatsApp review collection", href: "/whatsapp-review-collection" },
    { label: "UGC collection platform", href: "/ugc-collection-platform" },
    { label: "Beauty and skincare reviews", href: "/solutions/beauty-skincare" },
    { label: "How it works", href: "/#how-it-works" },
    { label: "Product features", href: "/#product" },
  ],
  company: [
    { label: "Blog", href: "/blog" },
    { label: "FAQ", href: "/#faq" },
    { label: "Join the waitlist", href: waitlistForm.path },
    { label: "Contact", href: "mailto:hello@ugcflow.in" },
    { label: "Log in", href: "/login" },
  ],
  legal: [
    { label: "Privacy policy", href: "/privacy" },
    { label: "Terms of use", href: "/terms" },
  ],
} as const;

export const site = {
  name: "UGCFlow",
  parentBrand: "NEXORA",
  email: "hello@ugcflow.in",
  locale: "en_IN",
  description:
    "UGCFlow is being built to turn delivered Shopify orders into WhatsApp review requests and customer photos and videos for Indian D2C brands.",
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://ugcflow.nexoraagent.online"
  ).replace(/\/+$/, ""),
};
