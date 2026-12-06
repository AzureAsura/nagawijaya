import { notFound } from "next/navigation";
import About from "@/components/About";
import Areas from "@/components/Areas";
import CTA from "@/components/CTA";
import FAQ from "@/components/FAQ";
import Testimonials from "@/components/Testimonials";
import WhatsappFloat from "@/components/shared/whatsapp-float";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Listings from "@/components/Listings";
import PriceTable from "@/components/PriceTable";
import Container from "@/components/shared/container";
import JsonLd from "@/components/shared/json-ld";
import { SELF_DRIVE_CARS, WHATSAPP_NUMBER, WITH_DRIVER_CARS } from "@/constant";
import { getDictionary, hasLocale } from "@/dictionaries";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <main id="top">
      <JsonLd lang={lang} dict={dict} />
      <Navbar lang={lang} dict={dict.nav} />
      <Hero dict={dict.hero} />
      <Listings
        id="pricelist"
        title={dict.pricelist.selfDrive.title}
        description={dict.pricelist.selfDrive.description}
        cars={SELF_DRIVE_CARS}
        dict={dict.pricelist}
        lang={lang}
      />
      <Listings
        title={dict.pricelist.withDriver.title}
        description={dict.pricelist.withDriver.description}
        cars={WITH_DRIVER_CARS}
        dict={dict.pricelist}
        lang={lang}
        pricesLabel={dict.prices.seeAll}
      />
      <section id="prices" className="pb-[12vw] lg:pb-[5vw]">
        <Container className="lg:mx-auto lg:max-w-[64vw]">
          <h2 className="font-display text-balance text-center text-[8vw] leading-[10vw] text-[#161616] lg:text-[3.2vw] lg:leading-[4vw]">
            {dict.prices.table.title}
          </h2>
          <p className="mt-[3vw] text-center text-[3.8vw] leading-[6vw] text-[#161616]/70 lg:mt-[1vw] lg:text-[1.1vw] lg:leading-[1.7vw]">
            {dict.prices.table.intro}
          </p>
          <div className="mt-[7vw] lg:mt-[2.5vw]">
            <PriceTable dict={dict} />
          </div>
          <div className="mt-[7vw] flex justify-center lg:mt-[2vw]">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(dict.prices.bookMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-[#161616] px-[8vw] py-[4vw] text-[4vw] leading-none text-white transition-opacity hover:opacity-80 lg:px-[2.2vw] lg:py-[1.1vw] lg:text-[1.05vw]"
            >
              {dict.prices.book}
            </a>
          </div>
        </Container>
      </section>
      <About dict={dict.about} />
      <Gallery dict={dict.gallery} />
      <Testimonials dict={dict.testimonials} />
      <Areas dict={dict.areas} />
      <FAQ terms={dict.terms} faq={dict.faq} />
      <CTA content={dict.cta} />
      <Footer
        lang={lang}
        dict={dict.footer}
        nav={dict.nav}
        areas={dict.areas}
      />
      <WhatsappFloat dict={dict.whatsapp} />
    </main>
  );
}
