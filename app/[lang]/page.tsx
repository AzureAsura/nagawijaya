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
import JsonLd from "@/components/shared/json-ld";
import { SELF_DRIVE_CARS, WITH_DRIVER_CARS } from "@/constant";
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
