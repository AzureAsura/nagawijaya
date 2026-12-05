import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import CardListing from "@/components/shared/card-listing";
import Container from "@/components/shared/container";
import PriceList from "@/components/PriceList";
import ModelJsonLd from "@/components/shared/model-json-ld";
import WhatsappFloat from "@/components/shared/whatsapp-float";
import {
  BRAND,
  CAR_KEYS,
  CAR_SLUGS,
  PRICE_LIST_SLUG,
  WHATSAPP_NUMBER,
  WITH_DRIVER_CARS,
  type CarKey,
  ogImages,
} from "@/constant";
import { LOCALES, getDictionary, hasLocale, type Locale } from "@/dictionaries";

export const instant = false;

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => [
    { lang, car: PRICE_LIST_SLUG[lang] },
    ...CAR_KEYS.map((key) => ({ lang, car: CAR_SLUGS[key][lang] })),
  ]);
}

function findKey(lang: Locale, slug: string) {
  return CAR_KEYS.find((k) => CAR_SLUGS[k][lang] === slug);
}

function fill(text: string, values: Record<string, string>) {
  return Object.entries(values).reduce(
    (acc, [k, v]) => acc.replaceAll(`{${k}}`, v),
    text,
  );
}

function ratesFor(key: CarKey, lang: Locale) {
  const dict = getDictionary(lang);
  const car = WITH_DRIVER_CARS.find((c) => c.key === key)!;
  const fmt = (n: number) => n.toLocaleString(dict.pricelist.numberLocale);
  const prices = car.options.map((o) => o.price);
  return {
    car,
    from: fmt(Math.min(...prices)),
    to: fmt(Math.max(...prices)),
    list: car.options
      .map(
        (o) =>
          `Rp ${fmt(o.price)} (${dict.pricelist.hours.replace("{n}", String(o.hours))}${o.type === "fdTour10Far" ? ", All In" : ""})`,
      )
      .join(", "),
  };
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/[car]">): Promise<Metadata> {
  const { lang, car: slug } = await params;
  if (!hasLocale(lang)) notFound();
  if (slug === PRICE_LIST_SLUG[lang]) {
    const p = getDictionary(lang).prices;
    return {
      title: p.title,
      description: p.description,
      alternates: {
        canonical: `/${lang}/${slug}`,
        languages: {
          en: `/en/${PRICE_LIST_SLUG.en}`,
          id: `/id/${PRICE_LIST_SLUG.id}`,
          "x-default": `/en/${PRICE_LIST_SLUG.en}`,
        },
      },
      openGraph: {
        type: "website",
        siteName: BRAND,
        title: p.title,
        description: p.description,
        url: `/${lang}/${slug}`,
        locale: getDictionary(lang).ogLocale,
        images: ogImages(lang, getDictionary(lang).meta.ogImageAlt),
      },
      twitter: {
        card: "summary_large_image",
        title: p.title,
        description: p.description,
        images: ogImages(lang, getDictionary(lang).meta.ogImageAlt),
      },
    };
  }
  const key = findKey(lang, slug);
  if (!key) notFound();
  const dict = getDictionary(lang);
  const m = dict.models.items[key];
  const r = ratesFor(key, lang);
  const description = fill(m.desc, {
    from: r.from,
    to: r.to,
    capacity: String(r.car.capacity),
  });
  const path = `/${lang}/${slug}`;

  return {
    title: m.title,
    description,
    alternates: {
      canonical: path,
      languages: {
        en: `/en/${CAR_SLUGS[key].en}`,
        id: `/id/${CAR_SLUGS[key].id}`,
        "x-default": `/en/${CAR_SLUGS[key].en}`,
      },
    },
    openGraph: {
      type: "website",
      siteName: BRAND,
      title: m.title,
      description,
      url: path,
      locale: dict.ogLocale,
      images: ogImages(lang, dict.meta.ogImageAlt),
    },
    twitter: {
      card: "summary_large_image",
      title: m.title,
      description,
      images: ogImages(lang, dict.meta.ogImageAlt),
    },
  };
}

export default async function CarPage({ params }: PageProps<"/[lang]/[car]">) {
  const { lang, car: slug } = await params;
  if (!hasLocale(lang)) notFound();
  if (slug === PRICE_LIST_SLUG[lang]) return <PriceList lang={lang} />;
  const key = findKey(lang, slug);
  if (!key) notFound();

  const dict = getDictionary(lang);
  const m = dict.models.items[key];
  const l = dict.models.labels;
  const r = ratesFor(key, lang);
  const values = {
    car: r.car.name,
    capacity: String(r.car.capacity),
    rates: r.list,
  };
  const faq = dict.models.faq.map((f) => ({
    question: fill(f.question, values),
    answer: fill(f.answer, values),
  }));
  const paths = {
    en: `/en/${CAR_SLUGS[key].en}`,
    id: `/id/${CAR_SLUGS[key].id}`,
  };
  const others = CAR_KEYS.filter((k) => k !== key);
  const message = encodeURIComponent(fill(l.bookMessage, values));

  return (
    <main id="top">
      <ModelJsonLd
        lang={lang}
        slug={slug}
        car={r.car}
        h1={m.h1}
        description={fill(m.desc, {
          from: r.from,
          to: r.to,
          capacity: values.capacity,
        })}
        faq={faq}
        labels={{ home: l.home }}
      />
      <Navbar lang={lang} dict={dict.nav} base={`/${lang}`} paths={paths} />

      <section className="pt-[22vw] pb-[10vw] lg:pt-[9vw] lg:pb-[5vw]">
        <Container>
          <nav aria-label={l.breadcrumb}>
            <ol className="flex items-center gap-[2vw] text-[3.4vw] leading-none text-[#161616]/70 lg:gap-[0.6vw] lg:text-[0.95vw]">
              <li>
                <a
                  href={`/${lang}`}
                  className="transition-colors hover:text-[#b4532a]"
                >
                  {l.home}
                </a>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-[#161616]">
                {r.car.name}
              </li>
            </ol>
          </nav>

          <div className="mt-[6vw] grid grid-cols-1 gap-[10vw] lg:mt-[2vw] lg:grid-cols-12 lg:items-center lg:gap-[1.05vw]">
            <div className="lg:col-span-7 lg:pr-[4vw]">
              <h1 className="font-display text-balance text-[9vw] leading-[10.5vw] text-[#161616] lg:text-[4vw] lg:leading-[4.8vw]">
                {m.h1}
              </h1>
              <p className="mt-[5vw] text-[4vw] leading-[6.2vw] text-[#161616]/80 lg:mt-[1.5vw] lg:text-[1.2vw] lg:leading-[1.9vw]">
                {m.intro}
              </p>
              <p className="mt-[3vw] text-[4vw] leading-[6.2vw] text-[#161616] lg:mt-[1vw] lg:text-[1.2vw] lg:leading-[1.9vw]">
                {fill(m.best, values)}
              </p>
              <div className="mt-[7vw] flex flex-col gap-[3vw] sm:flex-row lg:mt-[2vw] lg:gap-[1vw]">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-[#161616] px-[8vw] py-[4vw] text-[4vw] leading-none text-white transition-opacity hover:opacity-80 lg:px-[2.2vw] lg:py-[1.1vw] lg:text-[1.05vw]"
                >
                  {l.book}
                </a>
                <a
                  href={`/${lang}#pricelist`}
                  className="inline-flex items-center justify-center rounded-full border border-[#161616]/30 px-[8vw] py-[4vw] text-[4vw] leading-none text-[#161616] transition-colors hover:border-[#b4532a] hover:text-[#b4532a] lg:px-[2.2vw] lg:py-[1.1vw] lg:text-[1.05vw]"
                >
                  {l.all}
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <CardListing
                car={r.car}
                index={0}
                dict={dict.pricelist}
                as="h2"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-[10vw] lg:py-[4vw]">
        <Container className="lg:mx-auto lg:max-w-[64vw]">
          <h2 className="font-heading text-[6vw] leading-[8vw] text-[#161616] lg:text-[1.9vw] lg:leading-[2.6vw]">
            {fill(l.faqTitle, values)}
          </h2>
          <div className="mt-[4vw] h-px bg-[#161616]/30 lg:mt-[1.5vw]" />
          <dl>
            {faq.map((f) => (
              <div
                key={f.question}
                className="border-b border-[#161616]/30 py-[5vw] lg:py-[1.5vw]"
              >
                <dt className="font-heading text-[4.2vw] leading-[6vw] text-[#161616] lg:text-[1.25vw] lg:leading-[1.8vw]">
                  <h3>{f.question}</h3>
                </dt>
                <dd className="mt-[2vw] text-[3.8vw] leading-[6vw] text-[#161616]/80 lg:mt-[0.6vw] lg:text-[1.05vw] lg:leading-[1.8vw]">
                  {f.answer}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="py-[10vw] lg:py-[4vw]">
        <Container className="lg:mx-auto lg:max-w-[64vw]">
          <h2 className="font-heading text-[6vw] leading-[8vw] text-[#161616] lg:text-[1.9vw] lg:leading-[2.6vw]">
            {l.others}
          </h2>
          <ul className="mt-[5vw] flex flex-col gap-[3vw] lg:mt-[1.5vw] lg:flex-row lg:gap-[1vw]">
            {others.map((k) => (
              <li key={k}>
                <a
                  href={`/${lang}/${CAR_SLUGS[k][lang]}`}
                  className="inline-flex rounded-full bg-[#f4f4f4] px-[6vw] py-[3.6vw] text-[4vw] leading-none text-[#161616] transition-colors hover:text-[#b4532a] lg:px-[1.8vw] lg:py-[0.9vw] lg:text-[1.05vw]"
                >
                  {dict.models.items[k].h1}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CTA content={dict.cta} />
      <Footer
        lang={lang}
        dict={dict.footer}
        nav={dict.nav}
        areas={dict.areas}
        base={`/${lang}`}
        paths={paths}
      />
      <WhatsappFloat dict={dict.whatsapp} />
    </main>
  );
}
