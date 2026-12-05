import type { CarKey, OptionType } from "@/constant";

export type Locale = "en" | "id";

export type Dictionary = {
  locale: Locale;
  ogLocale: string;
  meta: {
    title: string;
    description: string;
    keywords: string[];
    ogImageAlt: string;
    tagline: string;
  };
  nav: {
    label: string;
    links: string[];
    book: string;
    openMenu: string;
    closeMenu: string;
    language: string;
    prices: string;
  };
  hero: { title: string; subtitle: string; imageAlt: string };
  pricelist: {
    selfDrive: { title: string; description: string };
    withDriver: { title: string; description: string };
    options: Record<OptionType, string>;
    hours: string;
    perDay: string;
    capacity: string;
    people: string;
    book: string;
    bookMessage: string;
    carAlt: string;
    numberLocale: string;
  };
  about: {
    label: string;
    intro: string;
    lead: string;
    caption: string;
    imageAlt: string;
  };
  gallery: {
    title: string;
    description: string;
    loadMore: string;
    play: string;
    alts: string[];
    clipAlts: string[];
  };
  testimonials: {
    title: string;
    description: string;
    play: string;
    guest: string;
    videoName: string;
    videoDescription: string;
  };
  areas: {
    title: string;
    description: string;
    items: { name: string; text: string }[];
  };
  models: {
    labels: {
      home: string;
      breadcrumb: string;
      rates: string;
      book: string;
      bookMessage: string;
      others: string;
      all: string;
      faqTitle: string;
      seats: string;
    };
    items: Record<
      CarKey,
      {
        h1: string;
        title: string;
        desc: string;
        intro: string;
        best: string;
      }
    >;
    faq: { question: string; answer: string }[];
  };
  prices: {
    nav: string;
    title: string;
    description: string;
    h1: string;
    intro: string;
    breadcrumb: string;
    home: string;
    colDescription: string;
    colPrice: string;
    notesTitle: string;
    notes: string[];
    seeAll: string;
    book: string;
    bookMessage: string;
    carsTitle: string;
    groups: Record<
      | "transfer"
      | "hotel"
      | "activity"
      | "hdTour"
      | "fdTour8"
      | "fdTour10"
      | "fdTour10Far"
      | "charter"
      | "roundTrip"
      | "largeCars",
      { title: string; rows: string[] }
    >;
  };
  terms: { title: string; intro: string; items: string[] };
  faq: { title: string; items: { question: string; answer: string }[] };
  cta: {
    title: string;
    description: string;
    button: string;
    message: string;
    imageAlt: string;
  };
  footer: {
    description: string;
    explore: string;
    blog: string;
    contact: string;
    chat: string;
    contactItems: { label: string; value: string }[];
    copyright: string;
    madeWith: string;
  };
  whatsapp: { label: string; message: string };
};
