export type OptionType =
  "automatic" | "manual" | "hdTour" | "fdTour" | "fdTour10" | "fdTour10Far";

export type CarKey = "avanza" | "xenia" | "apv";

export type Car = {
  key: CarKey;
  name: string;
  image: string;
  price: number;
  capacity: number;
  options: { type: OptionType; price: number; hours: number }[];
};

const UNSPLASH = "https://images.unsplash.com/photo-";
const UNSPLASH_QUERY = "?w=1600&q=75";

export const SITE_URL = "https://nagawijaya.site";

export const BRAND = "Naga Wijaya";

export const CAR_SLUGS: Record<CarKey, { en: string; id: string }> = {
  avanza: { en: "bali-avanza-rental", id: "sewa-avanza-bali" },
  xenia: { en: "bali-xenia-rental", id: "sewa-xenia-bali" },
  apv: { en: "bali-apv-rental", id: "sewa-apv-bali" },
};

export const CAR_KEYS = Object.keys(CAR_SLUGS) as CarKey[];

export const PRICE_LIST_SLUG = {
  en: "bali-car-rental-prices-2026",
  id: "harga-sewa-mobil-bali-2026",
};

export type PriceGroupKey =
  | "transfer"
  | "hotel"
  | "activity"
  | "hdTour"
  | "fdTour8"
  | "fdTour10"
  | "fdTour10Far"
  | "charter"
  | "roundTrip";

export const PRICE_LIST: { key: PriceGroupKey; prices: number[] }[] = [
  {
    key: "transfer",
    prices: [
      245000, 245000, 305000, 375000, 430000, 600000, 750000, 450000, 500000,
      540000,
    ],
  },
  { key: "hotel", prices: [350000, 430000, 500000] },
  { key: "activity", prices: [350000, 350000, 350000, 350000] },
  { key: "hdTour", prices: [430000, 430000, 430000, 430000, 430000, 430000] },
  { key: "fdTour8", prices: [500000, 500000] },
  {
    key: "fdTour10",
    prices: [
      540000, 540000, 540000, 540000, 540000, 540000, 540000, 540000, 540000,
      540000, 540000, 540000, 540000, 650000,
    ],
  },
  {
    key: "fdTour10Far",
    prices: [
      600000, 600000, 600000, 600000, 600000, 600000, 600000, 600000, 600000,
      600000, 750000,
    ],
  },
  { key: "charter", prices: [430000, 500000, 540000, 600000] },
  { key: "roundTrip", prices: [700000, 850000] },
];

export const WHATSAPP_NUMBER = "6281339730648";

export const HERO_IMAGE = {
  src: "/images/hero.webp",
  width: 2400,
  height: 800,
};

export const SELF_DRIVE_CARS: Car[] = [
  {
    key: "avanza",
    name: "Toyota Avanza",
    image: "/images/cars/avanza.webp",
    price: 250000,
    capacity: 6,
    options: [
      { type: "automatic", price: 300000, hours: 24 },
      { type: "manual", price: 250000, hours: 24 },
    ],
  },
  {
    key: "xenia",
    name: "Daihatsu Xenia",
    image: "/images/cars/xenia.webp",
    price: 250000,
    capacity: 6,
    options: [
      { type: "automatic", price: 300000, hours: 24 },
      { type: "manual", price: 250000, hours: 24 },
    ],
  },
  {
    key: "apv",
    name: "Suzuki APV",
    image: "/images/cars/apv.webp",
    price: 300000,
    capacity: 7,
    options: [
      { type: "automatic", price: 350000, hours: 24 },
      { type: "manual", price: 300000, hours: 24 },
    ],
  },
];

const CHARTER = [
  { type: "hdTour", price: 430000, hours: 6 },
  { type: "fdTour", price: 500000, hours: 8 },
  { type: "fdTour10", price: 540000, hours: 10 },
  { type: "fdTour10Far", price: 600000, hours: 10 },
] as const;

export const WITH_DRIVER_CARS: Car[] = [
  {
    key: "avanza",
    name: "Toyota Avanza",
    image: "/images/cars/avanza.webp",
    price: 600000,
    capacity: 6,
    options: [...CHARTER],
  },
  {
    key: "xenia",
    name: "Daihatsu Xenia",
    image: "/images/cars/xenia.webp",
    price: 600000,
    capacity: 6,
    options: [...CHARTER],
  },
  {
    key: "apv",
    name: "Suzuki APV",
    image: "/images/cars/apv.webp",
    price: 600000,
    capacity: 7,
    options: [...CHARTER],
  },
];

export const ABOUT_IMAGE = `${UNSPLASH}1519641471654-76ce0107ad1b${UNSPLASH_QUERY}`;

export const CTA_IMAGE = `${UNSPLASH}1471444928139-48c5bf5173f8${UNSPLASH_QUERY}`;

export const GALLERY = [
  {
    src: "/images/gallery/g01.webp",
    width: 676,
    height: 900,
    position: "center",
  },
  {
    src: "/images/gallery/g02.webp",
    width: 658,
    height: 900,
    position: "center",
  },
  {
    src: "/images/gallery/g03.webp",
    width: 676,
    height: 900,
    position: "center",
  },
  {
    src: "/images/gallery/g04.webp",
    width: 900,
    height: 676,
    position: "center",
  },
  {
    src: "/images/gallery/g05.webp",
    width: 676,
    height: 900,
    position: "center",
  },
  {
    src: "/images/gallery/g06.webp",
    width: 624,
    height: 900,
    position: "center",
  },
  {
    src: "/images/gallery/g07.webp",
    width: 592,
    height: 900,
    position: "center",
  },
  {
    src: "/images/gallery/g08.webp",
    width: 506,
    height: 900,
    position: "center",
  },
  {
    src: "/images/gallery/g09.webp",
    width: 676,
    height: 900,
    position: "center",
  },
  {
    src: "/images/gallery/g10.webp",
    width: 900,
    height: 676,
    position: "center",
  },
  {
    src: "/images/gallery/g11.webp",
    width: 676,
    height: 900,
    position: "center",
  },
  {
    src: "/images/gallery/g12.webp",
    width: 506,
    height: 900,
    position: "center",
  },
  {
    src: "/images/gallery/g13.webp",
    width: 506,
    height: 900,
    position: "center",
  },
  {
    src: "/images/gallery/g14.webp",
    width: 506,
    height: 900,
    position: "center",
  },
  {
    src: "/images/gallery/g15.webp",
    width: 506,
    height: 900,
    position: "center",
  },
  {
    src: "/images/gallery/g16.webp",
    width: 506,
    height: 900,
    position: "center",
  },
  {
    src: "/images/gallery/g17.webp",
    width: 900,
    height: 676,
    position: "center",
  },
  {
    src: "/images/gallery/g18.webp",
    width: 900,
    height: 676,
    position: "center",
  },
  {
    src: "/images/gallery/g19.webp",
    width: 900,
    height: 702,
    position: "center",
  },
  {
    src: "/images/gallery/g20.webp",
    width: 416,
    height: 900,
    position: "center",
  },
  {
    src: "/images/gallery/g21.webp",
    width: 506,
    height: 900,
    position: "center",
  },
  {
    src: "/images/gallery/g22.webp",
    width: 506,
    height: 900,
    position: "center",
  },
  {
    src: "/images/gallery/g23.webp",
    width: 506,
    height: 900,
    position: "center",
  },
  {
    src: "/images/gallery/g24.webp",
    width: 676,
    height: 900,
    position: "center",
  },
  {
    src: "/images/gallery/g25.webp",
    width: 506,
    height: 900,
    position: "center",
  },
  {
    src: "/images/gallery/g26.webp",
    width: 900,
    height: 676,
    position: "center",
  },
  {
    src: "/images/gallery/g27.webp",
    width: 506,
    height: 900,
    position: "center",
  },
  {
    src: "/images/gallery/g28.webp",
    width: 506,
    height: 900,
    position: "center",
  },
  {
    src: "/images/gallery/g29.webp",
    width: 624,
    height: 900,
    position: "center",
  },
  {
    src: "/images/gallery/g30.webp",
    width: 900,
    height: 676,
    position: "center",
  },
  {
    src: "/images/gallery/g31.webp",
    width: 900,
    height: 676,
    position: "center",
  },
  {
    src: "/images/gallery/g32.webp",
    width: 492,
    height: 900,
    position: "center",
  },
  {
    src: "/images/gallery/g33.webp",
    width: 676,
    height: 900,
    position: "center",
  },
  {
    src: "/images/gallery/g34.webp",
    width: 900,
    height: 678,
    position: "center",
  },
  {
    src: "/images/gallery/g35.webp",
    width: 676,
    height: 900,
    position: "center",
  },
  {
    src: "/images/gallery/g36.webp",
    width: 900,
    height: 506,
    position: "center",
  },
  {
    src: "/images/gallery/g37.webp",
    width: 900,
    height: 420,
    position: "center",
  },
];

export const GALLERY_CLIPS = [
  {
    src: "/videos/clip-1.mp4",
    poster: "/videos/posters/clip-1.webp",
    width: 360,
    height: 640,
  },
  {
    src: "/videos/clip-2.mp4",
    poster: "/videos/posters/clip-2.webp",
    width: 360,
    height: 778,
  },
  {
    src: "/videos/clip-3.mp4",
    poster: "/videos/posters/clip-3.webp",
    width: 360,
    height: 640,
  },
];

export const GALLERY_CLIP_POSITIONS = [3, 11, 19];

export const TESTIMONIAL_VIDEOS = [
  {
    src: "/videos/testimonial-1.mp4",
    poster: "/videos/posters/testimonial-1.webp",
    duration: "PT22S",
  },
  {
    src: "/videos/testimonial-2.mp4",
    poster: "/videos/posters/testimonial-2.webp",
    duration: "PT1M3S",
  },
  {
    src: "/videos/testimonial-3.mp4",
    poster: "/videos/posters/testimonial-3.webp",
    duration: "PT58S",
  },
  {
    src: "/videos/testimonial-4.mp4",
    poster: "/videos/posters/testimonial-4.webp",
    duration: "PT2M15S",
  },
];

export const MEDIA_DATE = "2026-12-05";

export const NAV_HREFS = [
  "#pricelist",
  "#about",
  "#gallery",
  "#testimonials",
  "#faq",
] as const;
