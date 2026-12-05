import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Container from "@/components/shared/container";
import WhatsappFloat from "@/components/shared/whatsapp-float";
import { BRAND, ogImages } from "@/constant";
import { getDictionary, hasLocale } from "@/dictionaries";
import { getBlog } from "@/dictionaries/blog";

export const instant = false;

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/blog">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { labels } = getBlog(lang);
  const dict = getDictionary(lang);

  return {
    title: `${labels.title} | ${BRAND}`,
    description: labels.description,
    alternates: {
      canonical: `/${lang}/blog`,
      languages: {
        en: "/en/blog",
        id: "/id/blog",
        "x-default": "/en/blog",
      },
    },
    openGraph: {
      type: "website",
      siteName: BRAND,
      title: labels.title,
      description: labels.description,
      url: `/${lang}/blog`,
      locale: dict.ogLocale,
      images: ogImages(lang, dict.meta.ogImageAlt),
    },
    twitter: {
      card: "summary_large_image",
      title: labels.title,
      description: labels.description,
      images: ogImages(lang, dict.meta.ogImageAlt),
    },
  };
}

export default async function BlogIndex({ params }: PageProps<"/[lang]/blog">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const { labels, posts } = getBlog(lang);

  return (
    <main id="top">
      <Navbar
        lang={lang}
        dict={dict.nav}
        base={`/${lang}`}
        paths={{ en: "/en/blog", id: "/id/blog" }}
      />
      <section className="pt-[22vw] pb-[10vw] lg:pt-[9vw] lg:pb-[5vw]">
        <Container className="lg:mx-auto lg:max-w-[64vw]">
          <nav aria-label={labels.breadcrumb}>
            <ol className="flex items-center gap-[2vw] text-[3.4vw] leading-none text-[#161616]/70 lg:gap-[0.6vw] lg:text-[0.95vw]">
              <li>
                <a
                  href={`/${lang}`}
                  className="transition-colors hover:text-[#b4532a]"
                >
                  {labels.home}
                </a>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-[#161616]">
                Blog
              </li>
            </ol>
          </nav>
          <h1 className="font-display mt-[6vw] text-balance text-[9vw] leading-[10.5vw] text-[#161616] lg:mt-[2vw] lg:text-[4vw] lg:leading-[4.8vw]">
            {labels.title}
          </h1>
          <p className="mt-[4vw] text-[4vw] leading-[6.2vw] text-[#161616]/80 lg:mt-[1.2vw] lg:text-[1.2vw] lg:leading-[1.9vw]">
            {labels.description}
          </p>
          <ul className="mt-[8vw] lg:mt-[3vw]">
            {posts.map((p) => (
              <li
                key={p.key}
                className="border-t border-[#161616]/30 py-[6vw] last:border-b lg:py-[2vw]"
              >
                <h2 className="font-heading text-[5vw] leading-[7vw] text-[#161616] lg:text-[1.6vw] lg:leading-[2.2vw]">
                  <a
                    href={`/${lang}/blog/${p.slug}`}
                    className="transition-colors hover:text-[#b4532a]"
                  >
                    {p.title}
                  </a>
                </h2>
                <p className="mt-[2vw] text-[3.8vw] leading-[6vw] text-[#161616]/80 lg:mt-[0.6vw] lg:text-[1.05vw] lg:leading-[1.7vw]">
                  {p.description}
                </p>
                <a
                  href={`/${lang}/blog/${p.slug}`}
                  className="mt-[3vw] inline-block text-[3.8vw] leading-none text-[#b4532a] lg:mt-[1vw] lg:text-[1vw]"
                >
                  {labels.read}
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
        paths={{ en: "/en/blog", id: "/id/blog" }}
      />
      <WhatsappFloat dict={dict.whatsapp} />
    </main>
  );
}
