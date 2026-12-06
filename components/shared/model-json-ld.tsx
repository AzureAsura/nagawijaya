import { BRAND, SITE_URL, type Car } from "@/constant";
import type { Locale } from "@/dictionaries";

export default function ModelJsonLd({
  lang,
  slug,
  car,
  h1,
  description,
  faq,
  labels,
}: {
  lang: Locale;
  slug: string;
  car: Car;
  h1: string;
  description: string;
  faq: { question: string; answer: string }[];
  labels: { home: string };
}) {
  const url = `${SITE_URL}/${lang}/${slug}`;
  const prices = car.options.map((o) => o.price);

  const graph = [
    {
      "@type": "Service",
      "@id": `${url}#product`,
      serviceType: "Car rental",
      provider: { "@id": `${SITE_URL}/#business` },
      areaServed: { "@type": "Place", name: "Bali" },
      name: h1,
      description,
      image: `${SITE_URL}${car.image}`,
      brand: { "@type": "Brand", name: car.name.split(" ")[0] },
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "IDR",
        lowPrice: Math.min(...prices),
        highPrice: Math.max(...prices),
        offerCount: prices.length,
        availability: "https://schema.org/InStock",
        url,
        seller: { "@id": `${SITE_URL}/#business` },
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: labels.home,
          item: `${SITE_URL}/${lang}`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: `${car.name} | ${BRAND}`,
          item: url,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: faq.map((f) => ({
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
