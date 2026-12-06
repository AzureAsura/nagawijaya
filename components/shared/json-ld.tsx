import {
  BRAND,
  MEDIA_DATE,
  SELF_DRIVE_CARS,
  TESTIMONIAL_VIDEOS,
  SITE_URL,
  WHATSAPP_NUMBER,
  WITH_DRIVER_CARS,
} from "@/constant";
import type { Dictionary, Locale } from "@/dictionaries";

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export default function JsonLd({
  lang,
  dict,
}: {
  lang: Locale;
  dict: Dictionary;
}) {
  const url = `${SITE_URL}/${lang}`;
  const cars = [...SELF_DRIVE_CARS, ...WITH_DRIVER_CARS];
  const prices = cars.flatMap((c) => c.options.map((o) => o.price));

  const graph = [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: BRAND,
      inLanguage: ["en", "id"],
    },
    {
      "@type": "AutoRental",
      "@id": `${SITE_URL}/#business`,
      name: BRAND,
      url,
      logo: `${SITE_URL}/icon.png`,
      description: dict.meta.description,
      image: `${SITE_URL}/images/og-${lang}.jpg`,
      telephone: `+${WHATSAPP_NUMBER}`,
      priceRange: `Rp ${Math.min(...prices).toLocaleString("en-US")} - Rp ${Math.max(...prices).toLocaleString("en-US")}`,
      currenciesAccepted: "IDR",
      availableLanguage: ["English", "Indonesian"],
      address: {
        "@type": "PostalAddress",
        addressRegion: "Bali",
        addressCountry: "ID",
      },
      areaServed: dict.areas.items.map((a) => ({
        "@type": "Place",
        name: a.name,
      })),
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: DAYS,
        opens: "00:00",
        closes: "23:59",
      },
    },
    {
      "@type": "ItemList",
      "@id": `${url}#cars`,
      name: dict.pricelist.selfDrive.title,
      itemListElement: cars.map((car, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Service",
          serviceType: "Car rental",
          name: car.name,
          description: `${car.name}: ${dict.meta.description}`,
          brand: { "@type": "Brand", name: car.name.split(" ")[0] },
          provider: { "@id": `${SITE_URL}/#business` },
          areaServed: { "@type": "Place", name: "Bali" },
          image: `${SITE_URL}${car.image}`,
          offers: {
            "@type": "Offer",
            priceCurrency: "IDR",
            price: car.price,
            availability: "https://schema.org/InStock",
            url,
          },
        },
      })),
    },
    ...TESTIMONIAL_VIDEOS.map((v, i) => ({
      "@type": "VideoObject",
      "@id": `${url}#video-${i + 1}`,
      name: dict.testimonials.videoName.replace("{n}", String(i + 1)),
      description: dict.testimonials.videoDescription,
      thumbnailUrl: `${SITE_URL}${v.poster}`,
      contentUrl: `${SITE_URL}${v.src}`,
      uploadDate: MEDIA_DATE,
      duration: v.duration,
    })),
    {
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: dict.faq.items.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": graph,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
