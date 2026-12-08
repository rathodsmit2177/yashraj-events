// ─────────────────────────────────────────────────────────────
//  Yashraj Events — all website content lives here.
//  Edit text, prices, phone numbers and images in this one file.
//  Images: put photos in /public/images/... and set `image: "/images/xyz.jpg"`.
//  If `image` is empty, a maroon & gold placeholder is shown.
// ─────────────────────────────────────────────────────────────

export const siteConfig = {
  name: "Yashraj Events",
  tagline: "Royal decor for every celebration",
  description:
    "Yashraj Events creates wedding, engagement, birthday and festive decorations — mandap, stage, entry gates, floral and balloon decor crafted with care.",
  phone: "+91 78198 28143",
  whatsapp: "917819828143", // country code, no + or spaces
  email: "hello@yashrajevents.in", // TODO
  address: "Your Studio Address, City, Gujarat", // TODO
  city: "Gujarat",
  mapEmbedUrl: "", // TODO: Google Maps → Share → Embed a map → paste the src URL
  hours: "Mon – Sun, 9:00 AM – 9:00 PM",
  social: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    youtube: "https://youtube.com/",
  },
  stats: [
    { value: "500+", label: "Events decorated" }, // TODO: your real numbers
    { value: "8+", label: "Years of experience" },
    { value: "50+", label: "Decor themes" },
    { value: "100%", label: "Made with love" },
  ],
};

export type EventType =
  | "wedding"
  | "engagement"
  | "haldi-mehendi"
  | "birthday"
  | "baby-shower"
  | "anniversary"
  | "housewarming"
  | "corporate";

export const eventTypeLabels: Record<EventType, string> = {
  wedding: "Wedding",
  engagement: "Engagement",
  "haldi-mehendi": "Haldi & Mehendi",
  birthday: "Birthday",
  "baby-shower": "Baby Shower",
  anniversary: "Anniversary",
  housewarming: "Housewarming",
  corporate: "Shop / Office Opening",
};

export type IconKey = "ring" | "crown" | "flowers" | "balloons" | "baby" | "hearts" | "home" | "store";

export interface Service {
  slug: string;
  eventType: EventType;
  title: string;
  icon: IconKey;
  short: string;
  description: string;
  startingPrice: number;
  includes: string[];
  image: string;
}

export const services: Service[] = [
  {
    slug: "wedding-decoration",
    eventType: "wedding",
    title: "Wedding Decoration",
    icon: "crown",
    short: "Mandap, stage, entry gate and venue decor for your big day.",
    description:
      "From a grand floral mandap to a royal reception stage, we design and set up complete wedding decor — entry gates, walkways, lighting, seating and photo corners — matched to your theme and budget.",
    startingPrice: 75000,
    includes: [
      "Mandap design & setup",
      "Reception stage backdrop",
      "Grand entry gate",
      "Walkway & aisle decor",
      "Fairy & warm lighting",
      "Photo booth corner",
    ],
    image: "/images/sample/wedding-mandap-34079355.jpg",
  },
  {
    slug: "engagement-decoration",
    eventType: "engagement",
    title: "Engagement / Ring Ceremony",
    icon: "ring",
    short: "Elegant stage and ring-ceremony setups for your sagai.",
    description:
      "Beautiful ring-ceremony stages with floral arches, neon name boards, ring platters and lighting that look stunning in photos.",
    startingPrice: 25000,
    includes: ["Stage backdrop", "Floral arch", "Neon name board", "Ring platter decor", "Couple seating"],
    image: "/images/sample/engagement-stage-33469001.jpg",
  },
  {
    slug: "haldi-mehendi-decoration",
    eventType: "haldi-mehendi",
    title: "Haldi & Mehendi Decor",
    icon: "flowers",
    short: "Bright marigold, umbrellas and swings for colourful functions.",
    description:
      "Vibrant yellow and green setups with marigold strings, umbrellas, jhula swings, low seating and props for fun Haldi and Mehendi functions.",
    startingPrice: 20000,
    includes: ["Marigold backdrop", "Jhula / swing", "Umbrella ceiling", "Floor seating (baithak)", "Props & signage"],
    image: "/images/sample/haldi-stage-39820645.jpg",
  },
  {
    slug: "birthday-decoration",
    eventType: "birthday",
    title: "Birthday Decoration",
    icon: "balloons",
    short: "Balloon and theme decor for kids' and adults' birthdays.",
    description:
      "Balloon arches, themed backdrops, cake tables and name boards — from simple home decor to full party halls, for kids' themes and milestone birthdays.",
    startingPrice: 5000,
    includes: ["Balloon arch / garland", "Theme backdrop", "Cake table decor", "Name & age board", "Welcome board"],
    image: "/images/sample/birthday-balloons-7548036.jpg",
  },
  {
    slug: "baby-shower-decoration",
    eventType: "baby-shower",
    title: "Baby Shower (Godh Bharai)",
    icon: "baby",
    short: "Soft pastel and floral setups for godh bharai and baby welcome.",
    description:
      "Graceful pastel decor with floral swings, mom-to-be chair, welcome boards and photo corners for baby showers and baby welcome functions.",
    startingPrice: 12000,
    includes: ["Mom-to-be seating", "Pastel backdrop", "Floral swing", "Welcome board", "Photo corner"],
    image: "/images/sample/baby-shower-38258862.jpg",
  },
  {
    slug: "anniversary-decoration",
    eventType: "anniversary",
    title: "Anniversary Decoration",
    icon: "hearts",
    short: "Romantic room, terrace and hall decor for anniversaries.",
    description:
      "Romantic surprises with candles, rose petals, heart balloons and fairy lights — at home, on a terrace or a full party hall for 25th and 50th anniversaries.",
    startingPrice: 4000,
    includes: ["Rose petal & candle decor", "Heart balloons", "Fairy lights", "Photo frame backdrop"],
    image: "/images/sample/anniversary-candles-11586397.jpg",
  },
  {
    slug: "housewarming-decoration",
    eventType: "housewarming",
    title: "Housewarming (Vastu Pujan)",
    icon: "home",
    short: "Traditional toran, rangoli and floral decor for griha pravesh.",
    description:
      "Traditional entrance torans, flower rangoli, pooja area decor and marigold strings for a blessed griha pravesh and vastu pujan.",
    startingPrice: 6000,
    includes: ["Entrance toran", "Flower rangoli", "Pooja area decor", "Marigold strings"],
    image: "/images/sample/housewarming-rangoli-36778018.jpg",
  },
  {
    slug: "shop-opening-decoration",
    eventType: "corporate",
    title: "Shop & Office Opening",
    icon: "store",
    short: "Ribbon-cutting, balloon and floral decor for openings.",
    description:
      "Make your opening memorable with balloon arches, ribbon-cutting setup, flower stands and branded backdrops.",
    startingPrice: 8000,
    includes: ["Balloon arch at entrance", "Ribbon-cutting setup", "Flower stands", "Branded backdrop"],
    image: "/images/sample/shop-opening-25310898.jpg",
  },
];

export interface Theme {
  slug: string;
  name: string;
  eventTypes: EventType[];
  description: string;
  startingPrice: number;
  image: string;
}

export const themes: Theme[] = [
  {
    slug: "royal-rajasthani",
    name: "Royal Rajasthani",
    eventTypes: ["wedding", "engagement"],
    description: "Maroon & gold drapes, jharokha frames, lanterns and marigold — a palace feel.",
    startingPrice: 90000,
    image: "/images/sample/royal-venue-38302968.jpg",
  },
  {
    slug: "traditional-gujarati",
    name: "Traditional Gujarati",
    eventTypes: ["wedding", "haldi-mehendi", "housewarming"],
    description: "Bandhani fabrics, mirror work, toran and brass accents.",
    startingPrice: 40000,
    image: "/images/sample/gujarati-matki-31002035.jpg",
  },
  {
    slug: "floral-elegance",
    name: "Floral Elegance",
    eventTypes: ["wedding", "engagement", "anniversary"],
    description: "Fresh roses, orchids and white florals with warm lighting.",
    startingPrice: 50000,
    image: "/images/sample/floral-white-37415974.jpg",
  },
  {
    slug: "pastel-dream",
    name: "Pastel Dream",
    eventTypes: ["engagement", "baby-shower", "birthday"],
    description: "Soft peach, blush and mint with pampas grass and neon signs.",
    startingPrice: 20000,
    image: "/images/sample/pastel-balloons-14457438.jpg",
  },
  {
    slug: "marigold-mela",
    name: "Marigold Mela",
    eventTypes: ["haldi-mehendi"],
    description: "Bright yellow marigolds, umbrellas, swings and colourful props.",
    startingPrice: 20000,
    image: "/images/sample/marigold-stage-39820649.jpg",
  },
  {
    slug: "boho-chic",
    name: "Boho Chic",
    eventTypes: ["engagement", "birthday", "anniversary"],
    description: "Macramé, pampas, rattan and earthy tones for a modern look.",
    startingPrice: 18000,
    image: "/images/sample/boho-pampas-28834571.jpg",
  },
  {
    slug: "jungle-safari",
    name: "Jungle Safari (Kids)",
    eventTypes: ["birthday"],
    description: "Green balloons, animal cut-outs and leafy backdrops.",
    startingPrice: 8000,
    image: "/images/sample/jungle-party-2337838.jpg",
  },
  {
    slug: "princess-castle",
    name: "Princess Castle (Kids)",
    eventTypes: ["birthday"],
    description: "Pink & gold balloons, castle backdrop and crown props.",
    startingPrice: 8000,
    image: "/images/sample/princess-birthday-19742191.jpg",
  },
];

export interface Package {
  name: string;
  price: number;
  tagline: string;
  features: string[];
  popular?: boolean;
}

// TODO: set your real package prices
export const packages: Package[] = [
  {
    name: "Silver",
    price: 15000,
    tagline: "Perfect for home functions & small gatherings",
    features: [
      "One themed backdrop",
      "Balloon / floral garland",
      "Name or welcome board",
      "Basic fairy lighting",
      "Setup & removal included",
    ],
  },
  {
    name: "Gold",
    price: 45000,
    tagline: "Ideal for engagements, haldi & mid-size events",
    popular: true,
    features: [
      "Premium stage backdrop",
      "Entry gate decor",
      "Fresh + artificial flower mix",
      "Couple / guest-of-honour seating",
      "Photo booth corner",
      "Warm & fairy lighting",
      "Setup & removal included",
    ],
  },
  {
    name: "Royal",
    price: 125000,
    tagline: "Complete wedding & reception decor",
    features: [
      "Mandap + reception stage",
      "Grand entry gate & walkway",
      "Fresh floral arrangements",
      "Full venue lighting design",
      "Table & seating decor",
      "Photo booth + neon sign",
      "Dedicated decor manager",
    ],
  },
];

export interface GalleryItem {
  id: number;
  title: string;
  eventType: EventType;
  image: string;
}

// SAMPLE photos (free Pexels stock, in /public/images/sample — the number in each file name is its Pexels photo ID).
// Replace `image` with your real event photos (e.g. "/images/gallery/wedding-1.jpg")
export const gallery: GalleryItem[] = [
  { id: 1, title: "Royal Mandap", eventType: "wedding", image: "/images/sample/mandap-pillars-39797460.jpg" },
  { id: 2, title: "Reception Stage", eventType: "wedding", image: "/images/sample/reception-stage-15242526.jpg" },
  { id: 3, title: "Grand Entry Gate", eventType: "wedding", image: "/images/sample/entry-gate-16137163.jpg" },
  { id: 4, title: "Ring Ceremony Stage", eventType: "engagement", image: "/images/sample/ring-tray-18504880.jpg" },
  { id: 5, title: "Neon Name Backdrop", eventType: "engagement", image: "/images/sample/neon-sign-2002719.jpg" },
  { id: 6, title: "Marigold Haldi Setup", eventType: "haldi-mehendi", image: "/images/sample/marigold-garland-38697658.jpg" },
  { id: 7, title: "Mehendi Swing", eventType: "haldi-mehendi", image: "/images/sample/marigold-stage-39820649.jpg" },
  { id: 8, title: "Jungle Theme Birthday", eventType: "birthday", image: "/images/sample/jungle-birthday-2337847.jpg" },
  { id: 9, title: "1st Birthday Balloon Arch", eventType: "birthday", image: "/images/sample/balloon-arch-10651684.jpg" },
  { id: 10, title: "Godh Bharai Pastel Decor", eventType: "baby-shower", image: "/images/sample/baby-shower-table-29964260.jpg" },
  { id: 11, title: "25th Anniversary Stage", eventType: "anniversary", image: "/images/sample/anniversary-petals-13767931.jpg" },
  { id: 12, title: "Griha Pravesh Toran", eventType: "housewarming", image: "/images/sample/diya-rangoli-11661801.jpg" },
  { id: 13, title: "Floral Walkway Arch", eventType: "wedding", image: "/images/sample/floral-walkway-12846021.jpg" },
  { id: 14, title: "Initials Floral Backdrop", eventType: "engagement", image: "/images/sample/initials-backdrop-17717577.jpg" },
  { id: 15, title: "Baby Shower Dessert Table", eventType: "baby-shower", image: "/images/sample/baby-shower-dessert-1682462.jpg" },
  { id: 16, title: "Diya & Petal Decor", eventType: "housewarming", image: "/images/sample/diya-decor-4078516.jpg" },
];

export interface Testimonial {
  name: string;
  event: string;
  message: string;
  rating: number;
}

// SAMPLE ENTRIES — replace with real reviews from your clients before going live.
export const testimonials: Testimonial[] = [
  {
    name: "Client Name (sample)",
    event: "Wedding",
    message: "Replace this with a real review from a wedding client — what they loved about the decor.",
    rating: 5,
  },
  {
    name: "Client Name (sample)",
    event: "Birthday",
    message: "Replace this with a real review from a birthday client.",
    rating: 5,
  },
  {
    name: "Client Name (sample)",
    event: "Engagement",
    message: "Replace this with a real review from an engagement client.",
    rating: 5,
  },
];

export const heroSlides = [
  {
    title: "Weddings decorated like royalty",
    subtitle: "Mandap · Stage · Entry gates · Lighting",
    image: "/images/sample/wedding-mandap-34079355.jpg",
  },
  {
    title: "Engagements that shine",
    subtitle: "Floral arches, neon names & ring ceremony stages",
    image: "/images/sample/engagement-stage-33469001.jpg",
  },
  {
    title: "Birthdays full of colour",
    subtitle: "Balloon arches & theme decor at home or hall",
    image: "/images/sample/jungle-party-2337838.jpg",
  },
];

export const processSteps = [
  { title: "Share your idea", text: "Tell us the event, date, venue and budget through the quote form or WhatsApp." },
  { title: "Get a design & quote", text: "We suggest themes, share reference photos and send a clear quotation." },
  { title: "Book your date", text: "Pay a small advance to lock your date on our calendar." },
  { title: "We decorate, you celebrate", text: "Our team sets up on time and removes everything after the event." },
];

export const budgetRanges = [
  "Under ₹10,000",
  "₹10,000 – ₹25,000",
  "₹25,000 – ₹50,000",
  "₹50,000 – ₹1,00,000",
  "₹1,00,000 – ₹3,00,000",
  "Above ₹3,00,000",
];

export function formatINR(amount: number) {
  return "₹" + amount.toLocaleString("en-IN");
}
