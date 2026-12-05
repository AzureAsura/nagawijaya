import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Container from "@/components/shared/container";
import WhatsappFloat from "@/components/shared/whatsapp-float";
import {
  BRAND,
  CAR_SLUGS,
  SITE_URL,
  WHATSAPP_NUMBER,
  WITH_DRIVER_CARS,
  ogImages,
} from "@/constant";
import { LOCALES, getDictionary, hasLocale } from "@/dictionaries";
import { findPost, getBlog, postSlug } from "@/dictionaries/blog";

export const instant = false;

export function generateStaticParams() {
  return LOCALES.flatMap((lang) =>
    getBlog(lang).posts.map((p) => ({ lang, slug: p.slug })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/blog/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const post = findPost(lang, slug);
  if (!post) notFound();
  const dict = getDictionary(lang);

  return {
    title: `${post.title} | ${BRAND}`,
    description: post.description,
    alternates: {
      canonical: `/${lang}/blog/${slug}`,
      languages: {
        en: `/en/blog/${postSlug("en", post.key)}`,
        id: `/id/blog/${postSlug("id", post.key)}`,
        "x-default": `/en/blog/${postSlug("en", post.key)}`,
      },
    },
    openGraph: {
      type: "article",
      siteName: BRAND,
      title: post.title,
      description: post.description,
      url: `/${lang}/blog/${slug}`,
      locale: dict.ogLocale,
      publishedTime: post.date,
      images: ogImages(lang, dict.meta.ogImageAlt),
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: ogImages(lang, dict.meta.ogImageAlt),
    },
  };
}

export default async function BlogPostPage({
  params,
}: PageProps<"/[lang]/blog/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const post = findPost(lang, slug);
  if (!post) notFound();

  const dict = getDictionary(lang);
  const { labels, posts } = getBlog(lang);
  const url = `${SITE_URL}/${lang}/blog/${slug}`;
  const paths = {
    en: `/en/blog/${postSlug("en", post.key)}`,
    id: `/id/blog/${postSlug("id", post.key)}`,
  };
  const others = posts.filter((p) => p.key !== post.key);
  const message = encodeURIComponent(labels.ctaMessage);

  const graph = [
    {
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      dateModified: post.date,
      inLanguage: lang,
      mainEntityOfPage: url,
      author: { "@type": "Organization", name: BRAND, url: SITE_URL },
      publisher: { "@type": "Organization", name: BRAND, url: SITE_URL },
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
          name: "Blog",
          item: `${SITE_URL}/${lang}/blog`,
        },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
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
      <article className="pt-[22vw] pb-[10vw] lg:pt-[9vw] lg:pb-[5vw]">
        <Container className="lg:mx-auto lg:max-w-[56vw]">
          <nav aria-label={labels.breadcrumb}>
            <ol className="flex flex-wrap items-center gap-[2vw] text-[3.4vw] leading-none text-[#161616]/70 lg:gap-[0.6vw] lg:text-[0.95vw]">
              <li>
                <a
                  href={`/${lang}`}
                  className="transition-colors hover:text-[#b4532a]"
                >
                  {labels.home}
                </a>
              </li>
              <li aria-hidden>/</li>
              <li>
                <a
                  href={`/${lang}/blog`}
                  className="transition-colors hover:text-[#b4532a]"
                >
                  Blog
                </a>
              </li>
            </ol>
          </nav>
          <h1 className="font-display mt-[6vw] text-balance text-[8.5vw] leading-[10vw] text-[#161616] lg:mt-[2vw] lg:text-[3.6vw] lg:leading-[4.3vw]">
            {post.title}
          </h1>
          <p className="mt-[4vw] text-[3.4vw] leading-none text-[#161616]/70 lg:mt-[1.2vw] lg:text-[0.95vw]">
            {labels.published} <time dateTime={post.date}>{post.date}</time>
          </p>

          {post.sections.map((s) => (
            <section key={s.h} className="mt-[9vw] lg:mt-[3vw]">
              <h2 className="font-heading text-[6vw] leading-[8vw] text-[#161616] lg:text-[1.9vw] lg:leading-[2.6vw]">
                {s.h}
              </h2>
              {s.p.map((t) => (
                <p
                  key={t}
                  className="mt-[3vw] text-[4vw] leading-[6.4vw] text-[#161616]/80 lg:mt-[1vw] lg:text-[1.15vw] lg:leading-[1.9vw]"
                >
                  {t}
                </p>
              ))}
              {s.list && (
                <ul className="mt-[3vw] list-disc space-y-[2.5vw] pl-[5vw] text-[4vw] leading-[6.4vw] text-[#161616]/80 marker:text-[#b4532a] lg:mt-[1vw] lg:space-y-[0.7vw] lg:pl-[1.6vw] lg:text-[1.15vw] lg:leading-[1.9vw]">
                  {s.list.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <section className="mt-[10vw] lg:mt-[3.5vw]">
            <h2 className="font-heading text-[5vw] leading-[7vw] text-[#161616] lg:text-[1.5vw] lg:leading-[2.1vw]">
              {labels.cars}
            </h2>
            <ul className="mt-[4vw] flex flex-col gap-[3vw] lg:mt-[1.2vw] lg:flex-row lg:gap-[1vw]">
              {post.cars.map((k) => (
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
            <p className="mt-[8vw] font-heading text-[5vw] leading-[7vw] text-[#161616] lg:mt-[2.5vw] lg:text-[1.5vw] lg:leading-[2.1vw]">
              {labels.cta}
            </p>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-[4vw] inline-flex items-center justify-center rounded-full bg-[#161616] px-[8vw] py-[4vw] text-[4vw] leading-none text-white transition-opacity hover:opacity-80 lg:mt-[1.2vw] lg:px-[2.2vw] lg:py-[1.1vw] lg:text-[1.05vw]"
            >
              {labels.ctaButton}
            </a>
          </section>

          <section className="mt-[12vw] lg:mt-[4vw]">
            <h2 className="font-heading text-[5vw] leading-[7vw] text-[#161616] lg:text-[1.5vw] lg:leading-[2.1vw]">
              {labels.more}
            </h2>
            <ul className="mt-[4vw] space-y-[3vw] lg:mt-[1.2vw] lg:space-y-[0.7vw]">
              {others.map((p) => (
                <li key={p.key}>
                  <a
                    href={`/${lang}/blog/${p.slug}`}
                    className="text-[4vw] leading-[6vw] text-[#161616]/80 underline-offset-4 transition-colors hover:text-[#b4532a] hover:underline lg:text-[1.1vw] lg:leading-[1.7vw]"
                  >
                    {p.title}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </Container>
      </article>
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
