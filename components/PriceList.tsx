import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Container from "@/components/shared/container";
import WhatsappFloat from "@/components/shared/whatsapp-float";
import {
  CAR_KEYS,
  CAR_SLUGS,
  PRICE_LIST,
  PRICE_LIST_SLUG,
  SITE_URL,
  WHATSAPP_NUMBER,
  WITH_DRIVER_CARS,
} from "@/constant";
import { getDictionary, type Locale } from "@/dictionaries";

export default function PriceList({ lang }: { lang: Locale }) {
  const dict = getDictionary(lang);
  const p = dict.prices;
  const url = `${SITE_URL}/${lang}/${PRICE_LIST_SLUG[lang]}`;
  const paths = {
    en: `/en/${PRICE_LIST_SLUG.en}`,
    id: `/id/${PRICE_LIST_SLUG.id}`,
  };
  const rupiah = (n: number) =>
    `Rp ${n.toLocaleString(dict.pricelist.numberLocale)}`;
  const message = encodeURIComponent(p.bookMessage);

  const graph = [
    {
      "@type": "OfferCatalog",
      "@id": `${url}#catalog`,
      name: p.h1,
      url,
      inLanguage: lang,
      itemListElement: PRICE_LIST.map((g) => ({
        "@type": "OfferCatalog",
        name: p.groups[g.key].title,
        itemListElement: g.prices.map((price, i) => ({
          "@type": "Offer",
          priceCurrency: "IDR",
          price,
          itemOffered: {
            "@type": "Service",
            name: p.groups[g.key].rows[i],
          },
          seller: { "@id": `${SITE_URL}/#business` },
        })),
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: p.home,
          item: `${SITE_URL}/${lang}`,
        },
        { "@type": "ListItem", position: 2, name: p.nav, item: url },
      ],
    },
  ];

  return (
    <main id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": graph,
          }).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar lang={lang} dict={dict.nav} base={`/${lang}`} paths={paths} />
      <section className="pt-[26vw] pb-[10vw] lg:pt-[9vw] lg:pb-[5vw]">
        <Container className="lg:mx-auto lg:max-w-[64vw]">
          <nav aria-label={p.breadcrumb}>
            <ol className="flex items-center gap-[2vw] text-[3.4vw] leading-none text-[#161616]/70 lg:gap-[0.6vw] lg:text-[0.95vw]">
              <li>
                <a
                  href={`/${lang}`}
                  className="transition-colors hover:text-[#b4532a]"
                >
                  {p.home}
                </a>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-[#161616]">
                {p.nav}
              </li>
            </ol>
          </nav>
          <h1 className="font-display mt-[6vw] text-balance text-[9vw] leading-[10.5vw] text-[#161616] lg:mt-[2vw] lg:text-[4vw] lg:leading-[4.8vw]">
            {p.h1}
          </h1>
          <p className="mt-[4vw] text-[4vw] leading-[6.2vw] text-[#161616]/80 lg:mt-[1.2vw] lg:text-[1.2vw] lg:leading-[1.9vw]">
            {p.intro}
          </p>

          {PRICE_LIST.map((g) => (
            <section key={g.key} className="mt-[10vw] lg:mt-[3.5vw]">
              <h2 className="font-heading text-[5.4vw] leading-[7.2vw] text-[#161616] lg:text-[1.6vw] lg:leading-[2.2vw]">
                {p.groups[g.key].title}
              </h2>
              <table className="mt-[3vw] w-full border-collapse text-left lg:mt-[1vw]">
                <thead>
                  <tr className="border-b border-[#161616]/40 text-[3.4vw] leading-[5vw] text-[#161616]/70 lg:text-[0.95vw] lg:leading-[1.4vw]">
                    <th
                      scope="col"
                      className="py-[2vw] pr-[3vw] font-normal lg:py-[0.6vw]"
                    >
                      {p.colDescription}
                    </th>
                    <th
                      scope="col"
                      className="py-[2vw] text-right font-normal lg:py-[0.6vw]"
                    >
                      {p.colPrice}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {g.prices.map((price, i) => (
                    <tr
                      key={p.groups[g.key].rows[i]}
                      className="border-b border-[#161616]/15 align-top text-[3.8vw] leading-[5.8vw] text-[#161616] lg:text-[1.05vw] lg:leading-[1.6vw]"
                    >
                      <td className="py-[3vw] pr-[3vw] lg:py-[0.9vw]">
                        {p.groups[g.key].rows[i]}
                      </td>
                      <td className="whitespace-nowrap py-[3vw] text-right font-heading lg:py-[0.9vw]">
                        {rupiah(price)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          ))}

          <section className="mt-[12vw] rounded-[3vw] bg-[#f4f4f4] p-[6vw] lg:mt-[4vw] lg:rounded-[1.2vw] lg:p-[2.2vw]">
            <h2 className="font-heading text-[5.4vw] leading-[7.2vw] text-[#161616] lg:text-[1.6vw] lg:leading-[2.2vw]">
              {p.notesTitle}
            </h2>
            <ul className="mt-[4vw] list-disc space-y-[2.5vw] pl-[5vw] text-[3.8vw] leading-[6vw] text-[#161616]/80 marker:text-[#b4532a] lg:mt-[1.2vw] lg:space-y-[0.6vw] lg:pl-[1.6vw] lg:text-[1.05vw] lg:leading-[1.7vw]">
              {p.notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </section>

          <div className="mt-[8vw] flex flex-col gap-[3vw] lg:mt-[2.5vw] lg:flex-row lg:items-center lg:gap-[1vw]">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-[#161616] px-[8vw] py-[4vw] text-[4vw] leading-none text-white transition-opacity hover:opacity-80 lg:px-[2.2vw] lg:py-[1.1vw] lg:text-[1.05vw]"
            >
              {p.book}
            </a>
          </div>

          <h2 className="font-heading mt-[10vw] text-[5vw] leading-[7vw] text-[#161616] lg:mt-[3.5vw] lg:text-[1.5vw] lg:leading-[2.1vw]">
            {p.carsTitle}
          </h2>
          <ul className="mt-[4vw] flex flex-col gap-[3vw] lg:mt-[1.2vw] lg:flex-row lg:gap-[1vw]">
            {CAR_KEYS.map((k) => (
              <li key={k}>
                <a
                  href={`/${lang}/${CAR_SLUGS[k][lang]}`}
                  className="inline-flex rounded-full bg-[#f4f4f4] px-[6vw] py-[3.6vw] text-[4vw] leading-none text-[#161616] transition-colors hover:text-[#b4532a] lg:px-[1.8vw] lg:py-[0.9vw] lg:text-[1.05vw]"
                >
                  {WITH_DRIVER_CARS.find((c) => c.key === k)!.name}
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
